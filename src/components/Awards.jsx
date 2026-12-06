import React, { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Section from './Section';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';
import Lightbox from './Lightbox';
import ZoomHint from './ZoomHint';
import { ArrowUpRight } from 'lucide-react';

// A gallery wall: every tile is identical, so the composition does not depend
// on how many there are. The old layout hard-coded one featured card plus a
// row of three, which meant a fifth entry would have left a hole. Adding one
// now is a single object in CREDENTIALS - the index, the column flow and the
// stagger all follow from the array.
const CREDENTIALS = [
  {
    type: 'certification',
    title: 'Microsoft Certified: Azure Administrator Associate',
    code: 'AZ-104',
    organization: 'Microsoft',
    date: 'Sep 2026',
    note: 'Valid through Sep 2027',
    summary:
      'Microsoft\u2019s associate-level Azure exam: identity and governance, storage, compute, virtual networking and monitoring \u2014 the operational core of running workloads on Azure, and the ground the landing-zone and hybrid work below is built on.',
    image: '/images/cert-az104.jpg',
    link: 'https://learn.microsoft.com/en-us/users/hoangphuoc-2027/credentials/e3cd4e2e0b4ee1a7',
  },
  {
    type: 'award',
    title: 'NET Challenge 2025',
    organization: 'Faculty of Computer Networks & Communications, UIT',
    date: 'Dec 2025',
    summary:
      'Academic networking contest run by the Faculty of Computer Networks & Communications at UIT, the faculty I study under. Completed the full competition track.',
    image: '/images/cert-net-challenge.jpg',
    link: 'https://nc.uit.edu.vn/hoat-dong/ket-qua-cuoc-thi-hoc-thuat-net-challenge-2025.html',
  },
  {
    type: 'award',
    title: 'VNPT AI Hackathon 2025 – Age of AInicorns',
    organization: 'VNPT AI',
    date: 'Dec 2025',
    note: 'Top 5, Track 2',
    summary:
      'National AI hackathon run by VNPT AI under the Age of AInicorns banner. Finished in the top five of Track 2.',
    image: '/images/cert-vnpt-ai.jpg',
    link: 'https://vnptai.io/certificates/hackathon/2025AI1767005240',
  },
  {
    type: 'award',
    title: 'VPBank Technology Hackathon 2025',
    organization: 'VPBank × AWS Vietnam',
    date: 'Nov 2025',
    note: 'Senior Track',
    summary:
      'VPBank\u2019s Hack2Hire technology hackathon, run with AWS Vietnam. Competed in the Senior Track over the full build-and-pitch format.',
    image: '/images/cert-vpbank.jpg',
    link: 'https://drive.google.com/file/d/1ihe17fquUsPippTBitXWyzi5MXQpIGpY/view?usp=drive_link',
  },
];

// Laid out as plates on a contact sheet rather than a grid of cards: a
// hairline rule between each, the frame on one side and its details printed
// beside it, sides alternating down the page. Square corners and no glass -
// the panel styling was the generic-portfolio part. Adding an entry is one
// object in CREDENTIALS; the number, the side it lands on and the rule above
// it all follow from the index.
const Plate = ({ index, reversed, onZoom, ...item }) => {
  const isCert = item.type === 'certification';
  const alt = item.title;

  return (
    <article className="group grid gap-8 border-t border-white/10 py-12 md:grid-cols-12 md:gap-12">
      <div className={`md:col-span-7 ${reversed ? 'md:order-2' : ''}`}>
        {item.image ? (
          <button
            type="button"
            onClick={() => onZoom?.({ src: item.image, alt })}
            aria-label={`Enlarge ${alt}`}
            className="group/zoom relative block w-full cursor-zoom-in overflow-hidden bg-white/[0.03] p-3 ring-1 ring-inset ring-white/10 transition-colors duration-500 hover:bg-white/[0.06]"
          >
            <img
              src={item.image}
              alt={alt}
              loading="lazy"
              className="max-h-[46vh] w-full object-contain transition-transform duration-700 group-hover/zoom:scale-[1.015]"
            />
            <ZoomHint />
          </button>
        ) : (
          <div className="grid aspect-[3/2] w-full place-items-center bg-white/[0.02] ring-1 ring-inset ring-white/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gray-600">
              No scan yet
            </span>
          </div>
        )}
      </div>

      <div
        className={`flex flex-col md:col-span-5 ${reversed ? 'md:order-1' : ''}`}
      >
        {/* the caption line of a contact sheet: plate number, rule, date */}
        <div className="flex items-center gap-4 font-mono text-[11px] text-gray-500">
          <span className="text-gray-400">{String(index).padStart(2, '0')}</span>
          <span className="h-px flex-1 bg-white/15 transition-colors duration-500 group-hover:bg-blue-400/50" />
          <span>{item.date}</span>
        </div>

        <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-gray-500">
          {isCert ? 'Certification' : 'Award'}
        </p>

        <h3 className="mt-3 text-2xl font-bold leading-tight text-white transition-colors duration-500 group-hover:text-blue-300">
          {item.title}
        </h3>

        {item.code && (
          <p className="mt-2 font-mono text-xs tracking-wider text-gray-400">
            {item.code}
          </p>
        )}

        <p className="mt-3 text-sm leading-relaxed text-blue-400">
          {item.organization}
        </p>
        {item.note && (
          <p className="mt-1 text-sm text-gray-500">{item.note}</p>
        )}

        {item.summary && (
          <>
            {/* rule-faint: the lightest weight, for dividing inside a block */}
            <div className="mt-5 border-t border-white/[0.07]" />
            <p className="mt-5 text-sm leading-relaxed text-gray-300">
              {item.summary}
            </p>
          </>
        )}

        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 border-b border-white/20 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-gray-400 transition-colors hover:border-blue-400 hover:text-white"
          >
            Verify
            <ArrowUpRight size={13} />
          </a>
        )}
      </div>
    </article>
  );
};

export default function Awards() {
  const [zoomed, setZoomed] = useState(null);
  const closeZoom = useCallback(() => setZoomed(null), []);

  return (
    <Section id="awards">
      <AnimatePresence>
        {zoomed && (
          <Lightbox src={zoomed.src} alt={zoomed.alt} onClose={closeZoom} />
        )}
      </AnimatePresence>

      <SectionHeading index="06" label="Credentials" meta="Four verified" wrapperClassName="mb-12">
        Certifications &amp; Awards
      </SectionHeading>

      <div className="mx-auto max-w-6xl border-b border-white/10">
        {CREDENTIALS.map((item, i) => (
          <ScrollReveal key={item.title} direction="up" delay={0}>
            <Plate
              index={i + 1}
              reversed={i % 2 === 1}
              {...item}
              onZoom={setZoomed}
            />
          </ScrollReveal>
        ))}
      </div>

    </Section>
  );
}
