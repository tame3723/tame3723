import React, { useState } from 'react';
import { IExperience } from '../data/types';
import { ArrowUpRight, Lock, MapPin, Calendar, Award, ExternalLink } from 'lucide-react';
import { CertificateModal } from './CertificateModal';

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
    <>
      <div className="relative border-l border-line ml-3 sm:ml-6 space-y-12 py-2 font-mono text-xs">
        {experiences.map((exp) => (
          <div key={exp.id} className="relative pl-6 sm:pl-8 space-y-4">
            {/* Timeline node marker */}
            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-surface-deep border-2 border-cyan shadow-[0_0_8px_rgba(6,182,212,0.6)]" />

            {/* Time & Org Metadata */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5 text-content-muted text-[11px]">
                <span className="inline-flex items-center gap-1 text-cyan font-bold">
                  <Calendar size={12} />
                  <span>{exp.exactPeriod || exp.period}</span>
                </span>
                <span>·</span>
                <span className="uppercase text-content-faint">{exp.type}</span>
                {exp.location && (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={11} />
                      <span>{exp.location}</span>
                    </span>
                  </>
                )}
              </div>

              {/* Title & Organization with Logo */}
              <div className="flex items-start gap-3 pt-1">
                {exp.logo && (
                  <div className="w-11 h-11 rounded-xl bg-surface border border-line/80 p-1 flex items-center justify-center shrink-0 shadow-md group-hover:border-cyan/40 transition-colors">
                    <img
                      src={exp.logo}
                      alt={exp.organization}
                      className="w-full h-full object-contain rounded-lg"
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-content-primary tracking-tight font-sans">
                    {exp.role}
                  </h3>
                  <div className="text-sm font-semibold text-content-secondary font-sans">
                    {exp.organization}
                  </div>
                </div>
              </div>
            </div>

            {/* Confidential tag if applicable */}
            {exp.isConfidential && (
              <div className="p-3 bg-surface-elevated/70 border border-line rounded-lg text-[11px] text-content-secondary flex items-start gap-2.5 max-w-2xl">
                <Lock size={13} className="text-cyan shrink-0 mt-0.5" />
                <span>{exp.confidentialityNote}</span>
              </div>
            )}

            {/* Bullet points */}
            <ul className="space-y-2.5 max-w-3xl font-sans text-xs sm:text-sm text-content-secondary leading-relaxed list-disc list-outside pl-4">
              {exp.bullets.map((bullet, bIdx) => (
                <li key={bIdx}>{bullet}</li>
              ))}
            </ul>

            {/* Skills tags, Project Link, and Certificate Action Button */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {exp.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-0.5 bg-surface border border-line rounded text-content-muted text-[10px]"
                >
                  {skill}
                </span>
              ))}

              {exp.certificateUrl && (
                <button
                  onClick={() =>
                    setActiveCert({
                      isOpen: true,
                      title: exp.certificateTitle || `${exp.organization} Certificate`,
                      issuer: exp.organization,
                      fileUrl: exp.certificateUrl!,
                      date: exp.period,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan/10 hover:bg-cyan/20 border border-cyan/40 hover:border-cyan text-cyan rounded text-[11px] font-bold ml-1 transition-all cursor-pointer"
                >
                  <Award size={12} />
                  <span>VIEW CERTIFICATE</span>
                  <ExternalLink size={10} />
                </button>
              )}

              {exp.projectLink && (
                <a
                  href={exp.projectLink}
                  className="inline-flex items-center gap-1 text-content-primary hover:text-cyan text-[11px] font-bold ml-2 transition-colors"
                >
                  <span>VIEW SYSTEM</span>
                  <ArrowUpRight size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Certificate Lightbox Modal */}
      <CertificateModal
        isOpen={activeCert.isOpen}
        onClose={() => setActiveCert((prev) => ({ ...prev, isOpen: false }))}
        title={activeCert.title}
        issuer={activeCert.issuer}
        fileUrl={activeCert.fileUrl}
        date={activeCert.date}
      />
    </>
  );
};
