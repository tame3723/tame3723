import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Code2,
  Database,
  Cpu,
  BarChart3,
  Globe,
  Server,
  MessageSquare,
  Plane,
  Binary,
} from 'lucide-react';
import { ISkillGroup } from '../data/types';
import { CertificateModal } from './CertificateModal';
import { Reveal } from './Reveal';

interface SkillListProps {
  skillGroups: ISkillGroup[];
}

const DOMAIN_ICONS = [
  Code2,
  Database,
  Cpu,
  BarChart3,
  Globe,
  Server,
  MessageSquare,
  Plane,
  Binary,
];

export const SkillList: React.FC<SkillListProps> = ({ skillGroups }) => {
  const [activeCert, setActiveCert] = useState<{
    isOpen: boolean;
    title: string;
    issuer: string;
    fileUrl: string;
  }>({
    isOpen: false,
    title: '',
    issuer: '',
    fileUrl: '',
  });

  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-saffron">
          <span className="w-[22px] h-px bg-saffron" />
          <span>04 / Technical Stack</span>
        </div>
        <h2 className="font-display text-[clamp(34px,5.2vw,58px)] font-semibold tracking-[-0.065em] leading-[0.98] text-lighttext">
          SKILLS &amp; <span className="text-saffron">TOOLING.</span>
        </h2>
      </div>

      {/* 3-Column Translucent Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {skillGroups.map((group, idx) => {
          const Icon = DOMAIN_ICONS[idx % DOMAIN_ICONS.length];
          return (
            <Reveal key={group.category} delay={idx * 0.02} className="h-full">
              <div className="h-full dark-glass-tile rounded-[4px] p-5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-full bg-saffron/15 border border-saffron/30 text-saffron flex items-center justify-center shrink-0">
                      <Icon size={16} />
                    </div>
                    <span className="font-mono text-xs text-lighttext-faint">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-lighttext leading-snug">
                        {group.category}
                      </h3>
                      {group.certificate && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveCert({
                              isOpen: true,
                              title: group.certificate!.name,
                              issuer: group.certificate!.issuer,
                              fileUrl: group.certificate!.fileUrl,
                            })
                          }
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[2px] bg-saffron/15 border border-saffron/30 text-saffron text-[10px] font-mono shrink-0 hover:bg-saffron hover:text-obsidian transition-colors cursor-pointer"
                        >
                          <Award size={10} />
                          <span>Cert</span>
                          <ArrowUpRight size={10} />
                        </button>
                      )}
                    </div>

                    <p className="text-xs text-lighttext-muted leading-[1.8]">
                      {group.skills.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <CertificateModal
        isOpen={activeCert.isOpen}
        onClose={() => setActiveCert((prev) => ({ ...prev, isOpen: false }))}
        title={activeCert.title}
        issuer={activeCert.issuer}
        fileUrl={activeCert.fileUrl}
      />
    </section>
  );
};
