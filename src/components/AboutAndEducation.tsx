import React, { useState } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { educationList } from '../data/education';
import { Reveal } from './Reveal';
import { CertificateModal } from './CertificateModal';

export const AboutAndEducation: React.FC = () => {
  const [activeCert, setActiveCert] = useState<{
    isOpen: boolean;
    title: string;
    issuer: string;
    fileUrl: string;
    date: string;
  }>({
    isOpen: false,
    title: '',
    issuer: '',
    fileUrl: '',
    date: '',
  });

  return (
    <section id="education" className="scroll-mt-24 space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-saffron">
          <span className="w-[22px] h-px bg-saffron" />
          <span>06 / Education</span>
        </div>
        <h2 className="font-display text-[clamp(34px,5.2vw,58px)] font-semibold tracking-[-0.065em] leading-[0.98] text-lighttext">
          ACADEMIC <span className="text-saffron">BACKGROUND.</span>
        </h2>
      </div>

      {/* Full-width horizontal hairline-divided Education rows */}
      <div className="border-t border-b border-lighttext/15 divide-y divide-lighttext/15">
        {educationList.map((item, idx) => {
          const isUpes = item.institution.includes('UPES');
          const isDis = item.institution.includes('Doon International');

          return (
            <Reveal key={item.institution} delay={idx * 0.05}>
              <div className="py-6 sm:px-4 hover:bg-white/[0.025] transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 max-w-2xl">
                  <div className="w-9 h-9 rounded-full bg-saffron/15 border border-saffron/30 text-saffron flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap size={16} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] text-saffron">{item.period}</div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-lighttext">
                      {item.degree}
                    </h3>
                    <div className="text-xs sm:text-sm text-lighttext-muted">{item.institution}</div>
                    {item.specialization && (
                      <div className="text-xs text-lighttext-muted">
                        Specialization:{' '}
                        <span className="text-lighttext font-medium">{item.specialization}</span>
                        {item.minor && (
                          <span>
                            {' '}
                            · Minor: <span className="text-saffron font-medium">{item.minor}</span>
                          </span>
                        )}
                      </div>
                    )}
                    {item.highlights && item.highlights.length > 0 && (
                      <ul className="space-y-1 text-xs text-lighttext-muted leading-relaxed list-disc list-outside pl-4 pt-1">
                        {item.highlights.map((h, i) => (
                          <li key={i}>{h}</li>
                        ))}
                      </ul>
                    )}

                    {/* Certificate Links */}
                    <div className="flex flex-wrap items-center gap-4 pt-2 text-[11px] font-mono">
                      {isUpes && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveCert({
                              isOpen: true,
                              title: 'Science Engineering Connect · Vth Rank Excellence',
                              issuer: 'UPES Applied Science Cluster',
                              fileUrl:
                                './assets/certificates/SEC_Top5_Certificate_of_Excellence_Tanishk_Sharma.pdf',
                              date: '2024 – 2025',
                            })
                          }
                          className="inline-flex items-center gap-1 text-saffron hover:underline cursor-pointer"
                        >
                          <Award size={12} />
                          <span>SEC Vth Rank Certificate</span>
                        </button>
                      )}

                      {isDis && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveCert({
                                isOpen: true,
                                title:
                                  'USERC Appreciation · 2nd Position in School (Class XII Science)',
                                issuer: 'USERC, DIT University & Divya Himgiri',
                                fileUrl:
                                  './assets/certificates/USERC_2nd_Position_Class12_Certificate_Tanishk_Sharma.pdf',
                                date: '2024',
                              })
                            }
                            className="inline-flex items-center gap-1 text-saffron hover:underline cursor-pointer"
                          >
                            <Award size={12} />
                            <span>USERC 2nd in School Certificate</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setActiveCert({
                                isOpen: true,
                                title: 'Class XII Graduation Certificate',
                                issuer: 'Doon International School Riverside Campus',
                                fileUrl:
                                  './assets/certificates/DIS_Class_XII_Graduation_Certificate_Tanishk_Sharma.pdf',
                                date: 'March 2024',
                              })
                            }
                            className="inline-flex items-center gap-1 text-lighttext-muted hover:text-saffron transition-colors cursor-pointer"
                          >
                            <Award size={12} />
                            <span>Graduation Certificate</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right-aligned Score */}
                <div className="md:text-right pl-12 md:pl-0 shrink-0">
                  <div className="font-display text-lg font-bold text-saffron">{item.score}</div>
                  <div className="font-mono text-[11px] text-lighttext-faint">{item.scoreLabel}</div>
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
        date={activeCert.date}
      />
    </section>
  );
};
