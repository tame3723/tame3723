import React, { useState } from 'react';
import { IExperience } from '../data/types';
import { ArrowUpRight, Lock, Award, Calendar, MapPin } from 'lucide-react';
import { CertificateModal } from './CertificateModal';
import { Reveal } from './Reveal';

interface TimelineProps {
  experiences: IExperience[];
}

export const Timeline: React.FC<TimelineProps> = ({ experiences }) => {
  const [activeCert, setActiveCert] = useState<{
    isOpen: boolean;
    title: string;
    issuer?: string;
    fileUrl: string;
    date?: string;
  }>({
    isOpen: false,
    title: '',
    fileUrl: '',
  });

  return (
    <section id="experience" className="scroll-mt-24 space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-saffron">
          <span className="w-[22px] h-px bg-saffron" />
          <span>03 / Experience</span>
        </div>
        <h2 className="font-display text-[clamp(34px,5.2vw,58px)] font-semibold tracking-[-0.065em] leading-[0.98] text-lighttext">
          INTERNSHIPS &amp; <span className="text-saffron">FIELD WORK.</span>
        </h2>
      </div>

      <div className="border-t border-b border-lighttext/15 divide-y divide-lighttext/15">
        {experiences.map((exp, idx) => (
          <Reveal key={exp.id} delay={idx * 0.05}>
            <div className="py-6 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-5 hover:bg-white/[0.025] transition-colors">
              {/* Left Column */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-3">
                  {exp.logo && (
                    <div className="w-10 h-10 rounded-[4px] bg-white/90 p-1 flex items-center justify-center shrink-0">
                      <img
                        src={exp.logo}
                        alt={exp.organization}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <div className="font-display text-base font-bold text-lighttext">
                      {exp.organization}
                    </div>
                    <div className="font-mono text-[11px] text-saffron flex items-center gap-1 mt-0.5">
                      <Calendar size={11} />
                      <span>{exp.exactPeriod || exp.period}</span>
                    </div>
                  </div>
                </div>

                {exp.location && (
                  <div className="inline-flex items-center gap-1 text-xs text-lighttext-muted">
                    <MapPin size={11} />
                    <span>{exp.location}</span>
                  </div>
                )}

                {exp.isConfidential && (
                  <div className="flex items-start gap-2 px-2.5 py-2 rounded-[3px] bg-white/[0.04] border border-lighttext/15 text-[11px] text-lighttext-muted">
                    <Lock size={11} className="text-saffron shrink-0 mt-0.5" />
                    <span>{exp.confidentialityNote}</span>
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="lg:col-span-8 space-y-3">
                <h3 className="font-display text-lg font-semibold text-lighttext">
                  {exp.role}
                </h3>

                <ul className="space-y-1.5 text-xs sm:text-[13px] text-lighttext-muted leading-relaxed list-disc list-outside pl-4">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-[2px] bg-white/[0.06] border border-lighttext/10 text-lighttext-muted font-mono text-[10px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                    {exp.certificateUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCert({
                            isOpen: true,
                            title: exp.certificateTitle || `${exp.organization} Certificate`,
                            issuer: exp.organization,
                            fileUrl: exp.certificateUrl!,
                            date: exp.period,
                          })
                        }
                        className="inline-flex items-center gap-1 text-saffron hover:underline cursor-pointer"
                      >
                        <Award size={13} />
                        <span>View Certificate</span>
                      </button>
                    )}

                    {exp.projectLink && (
                      <a
                        href={exp.projectLink}
                        className="inline-flex items-center gap-1 text-lighttext hover:text-saffron transition-colors"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <CertificateModal
        isOpen={activeCert.isOpen}
        onClose={() => setActiveCert((prev) => ({ ...prev, isOpen: false }))}
        title={activeCert.title}
        issuer={activeCert.issuer}
        fileUrl={activeCert.fileUrl}
        date={activeCert.date}
      />
    </section>
  );
};
