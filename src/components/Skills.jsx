import React from 'react';
import Section from './Section';
import SectionHeading from './SectionHeading';
import ScrollReveal from './ScrollReveal';
import { Code, Cloud, Shield, Languages, KeyRound, Boxes } from 'lucide-react';

const SkillCategory = ({ title, icon, skills }) => (
  <div className="group relative glass-panel p-6 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 h-full">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

    <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4 text-blue-400">
        {icon}
        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-700">{title}</h3>
        </div>
        <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
            <span
            key={skill}
            className="px-3 py-1 bg-blue-500/10 text-blue-200 rounded-full text-sm border border-blue-500/20"
            >
            {skill}
            </span>
        ))}
        </div>
    </div>
  </div>
);

export default function Skills() {
  const categories = [
    {
      title: 'Cloud Platforms',
      icon: <Cloud />,
      skills: ['Microsoft Azure', 'Microsoft 365', 'AWS', 'Google Cloud', 'OpenStack'],
    },
    {
      title: 'DevOps & IaC',
      icon: <Boxes />,
      skills: ['Terraform', 'Docker', 'Kubernetes (K3s)', 'Ansible', 'Azure DevOps', 'Git'],
    },
    {
      title: 'Identity & Endpoint',
      icon: <KeyRound />,
      skills: ['Entra ID', 'Active Directory', 'Entra Connect', 'Intune', 'Conditional Access'],
    },
    {
      title: 'Security',
      icon: <Shield />,
      skills: ['Defender for Endpoint', 'SPIFFE/SPIRE', 'OPA (Rego)', 'Keycloak', 'Envoy'],
    },
    {
      title: 'Scripting',
      icon: <Code />,
      skills: ['Python', 'Bash', 'PowerShell'],
    },
    {
      title: 'Certifications & Languages',
      icon: <Languages />,
      skills: ['Microsoft Certified: Azure Administrator Associate (AZ-104)', 'IELTS 6.0 (Valid until 06/2027)'],
    },
  ];

  return (
    <Section id="skills">
      <SectionHeading index="03" label="Skills" meta="Six disciplines" wrapperClassName="mb-12">
        Skills
      </SectionHeading>

      <div className="grid md:grid-cols-2 gap-20">
        {categories.map((cat, index) => (
          <ScrollReveal
            key={cat.title}
            direction={index % 2 === 0 ? 'left' : 'right'}
            className="h-full"
          >
            <SkillCategory {...cat} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
