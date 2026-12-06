import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import Section from './Section';
import ScrollReveal from './ScrollReveal';
import Lightbox from './Lightbox';
import ZoomHint from './ZoomHint';
import SectionHeading from './SectionHeading';
import { Github, Globe } from 'lucide-react';

// Vertical distance that advances the rail by one project. The rail no longer
// tracks the scrollbar one-to-one: scrolling past the halfway point of a step
// commits to the next project and the track springs there on its own.
const STEP_VH = 60;

// A mask clips everything outside its own box, so the vertical padding below is
// load-bearing: without it the cards' borders and shadows get shaved off.
const EDGE_FADE = {
  maskImage:
    'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
  // The fade is horizontal, but a mask also clips what the element paints.
  // Two separate things had to be fixed for the cards' drop shadows:
  //   mask-size   - the gradient only covered the border box, so there was no
  //                 mask over the shadow area at all;
  //   mask-clip   - defaults to border-box, and that CLIPS painting to the
  //                 box. Oversizing the mask alone changed nothing; this is
  //                 what actually let the shadow through.
  maskSize: '100% 400%',
  WebkitMaskSize: '100% 400%',
  maskPosition: 'center',
  WebkitMaskPosition: 'center',
  maskClip: 'no-clip',
  WebkitMaskClip: 'no-clip',
};

const ProjectCard = ({
  title,
  role,
  period,
  description,
  results,
  stack,
  link,
  images,
  onZoom,
}) => (
  <div className="group relative glass-panel p-8 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 h-full flex flex-col">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

    <div
      className={`relative z-10 grid h-full gap-8 ${
        images?.length ? 'lg:grid-cols-[1fr_1.15fr]' : 'grid-cols-1'
      }`}
    >
      {images?.length > 0 && (
        <div className="flex flex-col gap-5 self-start lg:order-2">
          {images.map((img) => (
            <figure key={img.src} className="m-0">
              <button
                type="button"
                onClick={() =>
                  onZoom?.({
                    src: img.full || img.src,
                    alt: `${title}${img.caption ? ` — ${img.caption}` : ''}`,
                  })
                }
                className="group/zoom relative w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-3"
              >
                {/* object-contain, never cover: cropping a diagram destroys it. */}
                <img
                  src={img.src}
                  alt={`${title}${img.caption ? ` — ${img.caption}` : ''}`}
                  loading="lazy"
                  className={`h-auto w-full rounded-xl object-contain transition-transform duration-500 group-hover/zoom:scale-[1.02] ${
                    images.length > 1 ? 'max-h-[26vh]' : 'max-h-[55vh]'
                  }`}
                />
                <ZoomHint />
              </button>
              {img.caption && (
                <figcaption className="mt-2 text-center text-xs uppercase tracking-wider text-gray-500">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      <div className="flex min-w-0 flex-col lg:order-1">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white transition-colors duration-700 group-hover:text-blue-400">
              {title}
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              {role} | {period}
            </p>
          </div>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-white/10 p-2 transition-all hover:bg-blue-500 hover:text-white"
            >
              {link.includes('github') ? <Github size={20} /> : <Globe size={20} />}
            </a>
          )}
        </div>

        <p className="mb-6 text-lg leading-relaxed text-gray-300">{description}</p>

        {results && (
          <div className="mb-6">
            <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-300">
              Key Results
            </h4>
            <ul className="list-inside list-disc space-y-1 text-sm text-gray-400">
              {results.map((res, i) => (
                <li key={i}>{res}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-4">
          {stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/5 bg-black/30 px-2 py-1 text-xs text-gray-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

function useIsDesktop(query = '(min-width: 768px)') {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

function HorizontalProjects({ projects, heading, onZoom }) {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  // One x-offset per project: the value that puts that card's centre on the
  // viewport's centre line. offsetLeft/offsetWidth are layout values, so the
  // track's own translateX never skews them.
  const [offsets, setOffsets] = useState([0]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track || !track.children.length) return;
      const half = window.innerWidth / 2;
      setOffsets(
        [...track.children].map(
          (child) => half - (child.offsetLeft + child.offsetWidth / 2)
        )
      );
    };
    measure();
    window.addEventListener('resize', measure);
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => {
      window.removeEventListener('resize', measure);
      observer.disconnect();
    };
  }, [projects]);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  const steps = Math.max(1, projects.length - 1);

  // Quantise the scroll position into a project index. Between two thresholds
  // nothing moves, so the rail reads as "the page advances a project" rather
  // than as the user dragging it by hand.
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(steps, Math.max(0, Math.round(v * steps)));
    setIndex((current) => (current === next ? current : next));
  });

  // target holds where the track should be; x follows it on a spring, which is
  // what makes the hand-off between projects feel driven rather than scrubbed.
  const target = useMotionValue(0);
  const x = useSpring(target, { stiffness: 140, damping: 26, mass: 0.6 });

  useEffect(() => {
    const to = offsets[index];
    if (to !== undefined) target.set(to);
  }, [index, offsets, target]);

  return (
    <div
      ref={wrapperRef}
      style={{ height: `calc(100vh + ${steps * STEP_VH}vh)` }}
      className="relative"
    >
      {/* The heading is pinned together with the rail rather than left in
          normal flow above it: otherwise jumping to #projects lands between the
          two, with the title half gone and the cards cut off at the fold.
          pt-20 clears the fixed header. */}
      <div className="clip-x sticky top-0 flex h-screen flex-col pt-20">
        {/* Flexible spacers instead of a fixed layout: the leftover height in
            the pinned frame is shared out 1 : 0.9 : 0.9 between above-title,
            title-to-rail and below-rail. On a tall window all three open up;
            on a short one they collapse to nothing and the content still
            fits, with the heading's own mb-4 as the floor. */}
        <div className="min-h-0 flex-1" />

        <div className="px-6 md:px-12 lg:px-20">{heading}</div>

        <div className="min-h-0 flex-[0.9]" />

        <div className="w-full py-4" style={EDGE_FADE}>
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-stretch gap-10 px-6 md:px-12 lg:px-20 will-change-transform"
          >
            {projects.map((project, i) => (
              <motion.div
                key={i}
                animate={{ opacity: i === index ? 1 : 0.45 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="w-[clamp(560px,70vw,1080px)] shrink-0"
              >
                <ProjectCard {...project} onZoom={onZoom} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="min-h-0 flex-[0.9]" />

        {/* One tick per project, so the step model is legible. */}
        <div className="rail-dots flex shrink-0 items-center justify-center gap-2 pb-8">
          {projects.map((_, i) => (
            <motion.span
              key={i}
              animate={{
                width: i === index ? 32 : 10,
                opacity: i === index ? 1 : 0.35,
              }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="h-[3px] rounded-full bg-gradient-to-r from-blue-400 to-cyan-200"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = [
    {
      title: "Zero Trust Detection & Response for Microservices in Multi-Cloud",
      role: "Graduation Thesis \u2013 University of Information Technology",
      period: "Oct 2025 \u2013 Present",
      description: "Zero Trust security detection and response system for a microservices financial workload spanning two K3s clusters (AWS and OpenStack) joined over WireGuard, with SPIFFE/SPIRE workload identity, OPA policy decisions, Envoy enforcement, Keycloak OIDC and a Loki/Grafana SIEM.",
      results: [
        "Added an ML/DL SOAR layer over labelled telemetry",
        "18-field JSON log schema carrying MITRE ATT&CK ground truth, exported from Loki into training datasets",
        "Pluggable inference service wired to automated response hooks",
        "5-minute certificate rotation and ~12ms authorisation latency, infrastructure fully automated via IaC"
      ],
      stack: ["AWS", "OpenStack", "Kubernetes (K3s)", "Terraform", "Ansible", "WireGuard", "SPIFFE/SPIRE", "OPA (Rego)", "Envoy", "Keycloak", "Loki", "Grafana", "Python"],
      images: [
        {
          src: "/images/zta-hld-card.png",
          full: "/images/zta-hld.png",
          caption: "High-level architecture",
        },
        {
          src: "/images/zta-flow-card.png",
          full: "/images/zta-flow.png",
          caption: "Authentication & authorization flow",
        },
      ],
      link: "https://github.com/HoangBaoPhuoc/ZTA-MULTICLOUD"
    },
    {
      title: "Defense-in-Depth Security System Implementation",
      role: "University of Information Technology",
      period: "Oct 2025 – Jan 2026",
      description: "Designed a multi-layer defense-in-depth security architecture and performed a black-box Red Team assessment to evaluate real-world attack resilience.",
      results: [
        "Compromised admin account via ARP Spoofing / MITM",
        "Bypassed file upload filters using Magic Bytes",
        "Validated WAF effectiveness, blocking approximately 80% of external exploits"
      ],
      stack: ["pfSense", "ModSecurity", "Apache", "Burp Suite", "Nmap", "Bettercap", "OpenSSL", "Wireshark"],
      images: [
        {
          src: "/images/did-hld.png",
          caption: "Network segmentation & defence layers",
        },
      ],
      link: null
    },
    {
      title: "VulnHunt-GPT – Smart Contract Vulnerability Detection System",
      role: "University of Information Technology",
      period: "Oct 2025 – Dec 2025",
      description: "Developed an AI-assisted vulnerability detection system for Solidity smart contracts by combining Deep Learning, Retrieval-Augmented Generation (RAG), and GPT-based reasoning.",
      results: [
        "Reduced false positives by 30–40% compared to traditional static analysis tools",
        "Supported real-time analysis with line-level vulnerability reporting",
        "Generated contextual security explanations to assist developers in remediation"
      ],
      stack: ["Python", "Solidity", "Deep Learning", "RAG", "GPT", "Smart Contract Security"],
      images: [
        {
          src: "/images/vulnhunt-flow.png",
          caption: "Detection pipeline",
        },
      ],
      link: "https://github.com/HoangBaoPhuoc/VulnHunt-GPT"
    },
    {
      title: "System Automation & IaC for Scalable Hybrid Cloud Infrastructure",
      role: "VPBank Hackathon – Senior Track",
      period: "Oct 2025 – Nov 2025",
      description: "Built an intelligent Infrastructure-as-Code (IaC) platform to automate deployment and management of a hybrid cloud environment connecting OpenStack and AWS via SD-WAN.",
      results: [
        "Reduced infrastructure provisioning time to under 15 minutes",
        "Improved cloud cost efficiency using AI-driven predictive auto-scaling",
        "Automated end-to-end deployment and scaling workflows"
      ],
      stack: ["Python (FastAPI)", "Terraform", "Ansible", "AWS (Transit Gateway)", "Google Gemini AI", "Grafana", "StrongSwan"],
      images: [
        {
          src: "/images/iac-hybrid.png",
          caption: "Hybrid cloud architecture",
        },
        {
          src: "/images/iac-layers.png",
          caption: "Layered component view",
        },
      ],
      link: "https://github.com/HoangBaoPhuoc/Automation-IaC-deploy-and-scaling-on-hybrid-cloud"
    },
    {
      title: "FraudGNN-RL – Adaptive Financial Fraud Detection",
      role: "University of Information Technology",
      period: "Feb 2025 – Jun 2025",
      description: "Developed an adaptive financial fraud detection system combining Graph Neural Networks (GNN) and Reinforcement Learning on large-scale transaction data.",
      results: [
        "Processed 550k+ transactions",
        "Achieved F1-score: 0.8957",
        "Achieved AUC-ROC: 0.9774",
        "Reached Recall@5%: 91.51%"
      ],
      stack: ["Python", "GNN", "Reinforcement Learning", "Machine Learning", "Deep Learning"],
      images: [
        {
          src: "/images/fraudgnn-pipeline.png",
          caption: "Model pipeline",
        },
        {
          src: "/images/fraudgnn-rl-fl.png",
          caption: "Reinforcement & federated learning design",
        },
      ],
      link: "https://github.com/HoangBaoPhuoc/Adaptive-Financial-Fraud-Detection-using-GNN-and-Reinforcement-Learning"
    },
    {
        title: "Post-Quantum Lightweight Authentication Scheme for IoT",
        role: "University of Information Technology",
        period: "Feb 2025 – Jun 2025",
        description: "Designed a post-quantum secure RFID authentication system to protect IoT environments against future quantum computing threats.",
        results: [
          "Implemented lightweight mutual authentication using AES-128 and Dilithium2",
          "Deployed on ESP32 devices",
          "Prevented Replay and MITM attacks",
          "Aligned with NIST SP 800-204 standards"
        ],
        stack: ["ESP32", "RFID", "MQTT", "Post-Quantum Cryptography (Dilithium2)", "AES-128", "SHA-256"],
        images: [
          {
            src: "/images/pq-architecture.png",
            caption: "System architecture by layer",
          },
          {
            src: "/images/pq-threat-model.png",
            caption: "Threat model & protected assets",
          },
        ],
        link: "https://github.com/HoangBaoPhuoc/Post-Quantum-Lightweight-Authentication-Scheme-for-IoT"
    },
    {
        title: "Youth Union Introduction Website",
        role: "Faculty of Computer Networks and Communications",
        period: "", 
        description: "Developed a full-stack website supporting Youth Union activities for the faculty.",
        results: [
            "Designed database schema",
            "Implemented admin logic and UI",
            "Ensured secure, maintainable, and scalable codebase"
        ],
        stack: ["Fullstack Development", "Database Design", "Web Security"],
        images: [
          {
            src: "/images/youth-union-home.jpg",
            caption: "Homepage",
          },
        ],
        link: "https://suctremmt.com"
    }
  ];

  const isDesktop = useIsDesktop();
  const [zoomed, setZoomed] = useState(null);

  const openZoom = useCallback((payload) => setZoomed(payload), []);
  const closeZoom = useCallback(() => setZoomed(null), []);

  const heading = (
    <SectionHeading index="05" label="Projects" meta="Seven selected" wrapperClassName="mb-12">Featured Projects</SectionHeading>
  );

  const railHeading = (
    <SectionHeading bare className="rail-heading mb-4">Featured Projects</SectionHeading>
  );

  const lightbox = (
    <AnimatePresence>
      {zoomed && <Lightbox src={zoomed.src} alt={zoomed.alt} onClose={closeZoom} />}
    </AnimatePresence>
  );

  // Mobile keeps the original vertical layout: horizontal panning fights with
  // native touch swipe and hides content from small screens.
  if (!isDesktop) {
    return (
      <Section id="projects">
        {heading}
        <div className="grid gap-20">
          {projects.map((project, index) => (
            <ScrollReveal key={index} direction="up" className="h-full">
              <ProjectCard {...project} onZoom={openZoom} />
            </ScrollReveal>
          ))}
        </div>
        {lightbox}
      </Section>
    );
  }

  return (
    <section id="projects">
      <HorizontalProjects
        projects={projects}
        heading={railHeading}
        onZoom={openZoom}
      />
      {lightbox}
    </section>
  );
}
