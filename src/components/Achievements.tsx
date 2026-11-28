import React, { useState } from 'react';
import { IAchievement } from '../data/types';
import { Award, FileText, ExternalLink } from 'lucide-react';
import { CertificateModal } from './CertificateModal';

interface AchievementsProps {
  achievements: IAchievement[];
}

export const Achievements: React.FC<AchievementsProps> = ({ achievements }) => {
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
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-content-muted font-semibold mb-2">
          Verified Honors & Commendations
        </div>

        {achievements.map((item) => (
          <div
            key={item.id}
            className="p-5 bg-surface/70 border border-line rounded-xl space-y-2 hover:border-line-hover transition-colors font-mono text-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h4 className="text-sm font-bold text-content-primary font-sans flex items-center gap-2">
                <Award size={14} className="text-cyan shrink-0" />
                <span>{item.title}</span>
              </h4>
              {item.date && (
                <span className="text-[10px] text-content-faint">{item.date}</span>
              )}
            </div>

            <div className="text-[11px] text-cyan font-sans font-medium">
              {item.issuer}
            </div>

            <p className="text-xs text-content-secondary font-sans leading-relaxed pt-1">
              {item.description}
            </p>

            {item.certificateFile && (
              <div className="pt-2">
                <button
                  onClick={() =>
                    setActiveCert({
                      isOpen: true,
                      title: item.title,
                      issuer: item.issuer,
                      fileUrl: item.certificateFile!,
                      date: item.date,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-elevated hover:bg-line border border-line rounded text-[11px] text-content-secondary hover:text-cyan transition-colors cursor-pointer"
                >
                  <FileText size={12} />
                  <span>VIEW ATTESTATION / CERTIFICATE</span>
                  <ExternalLink size={10} />
                </button>
              </div>
            )}
          </div>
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
    </>
  );
};
