import React from 'react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import ScrollReveal from './ScrollReveal';
import BrandMark from './BrandMark';

// Which cloud each engagement ran on. Adding a provider is one entry here
// plus its file in public/images/logos/.
const PLATFORMS = {
  azure: { name: 'Microsoft Azure', src: '/images/logos/azure.svg', short: 'AZ' },
  aws: { name: 'Amazon Web Services', src: '/images/logos/aws.svg', short: 'AWS' },
  gcp: { name: 'Google Cloud', src: '/images/logos/gcp.svg', short: 'GCP' },
};

const EngagementCard = ({
  title,
  period,
  description,
  result,
  stack,
  platform,
}) => {
  const cloud = PLATFORMS[platform];

  return (
    <div className="group/card relative glass-panel p-6 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 h-full flex flex-col">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500" />
    <div className="relative z-10 flex flex-col h-full">
      {/* the platform belongs to the engagement, not to the job title */}
      {cloud && (
        <div className="mb-4 flex items-center gap-2.5 border-b border-white/[0.07] pb-3">
          <BrandMark
            src={cloud.src}
            alt={cloud.name}
            fallback={cloud.short}
            size="sm"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500">
            {cloud.name}
          </span>
        </div>
      )}
      <h4 className="text-lg font-bold text-white group-hover/card:text-blue-400 transition-colors duration-700 leading-snug">
        {title}
      </h4>
      <p className="text-xs text-gray-400 font-mono mt-1">{period}</p>
      <p className="text-gray-300 mt-4 leading-relaxed text-base">{description}</p>
      {result && (
        <p className="text-gray-400 mt-3 leading-relaxed text-sm">
          <span className="text-blue-300 font-semibold">Result: </span>
          {result}
        </p>
      )}
      <div className="flex flex-wrap gap-2 pt-4 mt-auto border-t border-white/10">
        {stack.map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs bg-black/30 text-gray-400 rounded border border-white/5"
          >
            {tech}
          </span>
        ))}
        </div>
      </div>
    </div>
  );
};

export default function Experience() {
  const engagements = [
    {
      title: 'Azure Landing Zone – Terraform Resource Import',
      period: 'Nov 2026 – Present',
      description:
        "Brought an enterprise client's existing Azure estate – virtual machines, applications and supporting resources – from portal-managed to Terraform-managed infrastructure inside a governed Landing Zone.",
      result:
        'Reproducible state management and resource mapping with zero service disruption, putting previously untracked infrastructure under declarative change control.',
      platform: 'azure',
      stack: ['Terraform', 'Azure Landing Zone', 'Azure DevOps', 'PowerShell', 'Git'],
    },
    {
      title: 'AWS Landing Zone with Control Tower and Terraform',
      period: '2026',
      description:
        'Delivered a governed multi-account AWS Landing Zone, pairing AWS Control Tower for account provisioning and guardrails with Terraform for repeatable, version-controlled infrastructure.',
      result:
        'Validated every deployment phase in a dedicated lab account before client rollout, proving account structure, guardrails and network baseline ahead of production changes.',
      platform: 'aws',
      stack: ['AWS Control Tower', 'AWS Organizations', 'Terraform', 'IAM Identity Center', 'SCP', 'VPC'],
    },
    {
      title: 'Hybrid File Infrastructure Migration with Azure File Sync',
      period: '2026',
      description:
        'Designed and deployed Azure File Sync with DFS Namespace failover for a retail enterprise, delivering the high-level design, pre-deployment assessment, lab validation guide and PowerShell inventory scripts.',
      result:
        "Selected the correct Kerberos authentication path for the client's device join state and pre-empted sync failures caused by endpoint AV recall, DNS filtering and SSL inspection on sync endpoints.",
      platform: 'azure',
      stack: ['Azure Files', 'Azure File Sync', 'DFS Namespace', 'Active Directory', 'Entra Connect', 'Azure Arc'],
    },
    {
      title: 'Apigee API Management Platform on Google Cloud',
      period: 'Oct 2026 – Nov 2026',
      description:
        'Built and demonstrated an Apigee X proof of concept on Google Cloud for a client operating the platform independently, alongside a parallel lab evaluation of Apigee Hybrid v1.17 for multi-cloud gateway scenarios.',
      result:
        "Delivered a working deployment and handover demo, validating the hybrid runtime option against the client's on-premises constraints.",
      platform: 'gcp',
      stack: ['Google Cloud Platform', 'Apigee X', 'Apigee Hybrid', 'Kubernetes', 'API Gateway'],
    },
  ];

  return (
    <Section id="experience">
      <SectionHeading index="02" label="Experience" meta="Noventiq Vietnam" wrapperClassName="mb-12">
        Experience
      </SectionHeading>

      <ScrollReveal direction="up">
        <div className="group relative glass-panel rounded-3xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 mb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10 p-8">
            <div className="flex items-start gap-4">
              <BrandMark
                src="/images/logos/noventiq.svg"
                alt="Noventiq"
                fallback="NOV"
                size="lg"
              />
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-white leading-tight">Cloud Engineer</h3>
                <p className="text-cyan-400">Noventiq Vietnam — Microsoft CSP Partner</p>
                <p className="text-sm text-gray-400 font-mono">Apr 2026 – Present · Ho Chi Minh City</p>
              </div>
            </div>

            <p className="text-gray-300 leading-relaxed text-lg mt-6 text-justify">
              I deliver Azure and Microsoft 365 infrastructure projects for enterprise clients in banking,
              retail and manufacturing — from assessment and high-level design through lab validation to
              production rollout. Day to day that spans Infrastructure as Code with Terraform, hybrid identity
              between on-premises Active Directory and Entra ID, endpoint security with Microsoft Defender for
              Endpoint and Conditional Access, and multi-cloud work on AWS and Google Cloud.
            </p>
          </div>
        </div>
      </ScrollReveal>

      <h3 className="text-2xl font-bold text-white/80 mb-8 text-center">Selected Client Engagements</h3>

      <div className="grid lg:grid-cols-2 gap-10">
        {engagements.map((item, index) => (
          <ScrollReveal
            key={index}
            direction={index % 2 === 0 ? 'left' : 'right'}
            className="h-full"
          >
            <EngagementCard {...item} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
