import React, { useState } from 'react';
import { CertificateModal } from './CertificateModal';
import { Award, ExternalLink, FileText, Sparkles, Eye, ShieldCheck } from 'lucide-react';

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: 'pdf' | 'image';
  fileUrl: string;
  badge: string;
  description: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ai4sdg',
    title: 'AI4SDG Navonmesa Commendation Certificate',
    issuer: 'UPES Dehradun & IGNCA (Ministry of Culture, Govt. of India)',
    date: 'December 2024',
    type: 'pdf',
    fileUrl: './assets/certificates/AI4SDG_Navonmesa_Certificate_Tanishk_Sharma.pdf',
    badge: 'National Commendation',
    description: 'Official commendation awarded for architecting the VIVEKA Himalayan decision intelligence platform, presented at Indira Gandhi National Centre for the Arts.',
  },
  {
    id: 'upcl',
    title: 'UPCL Official Technical Internship Certificate',
    issuer: 'Uttarakhand Power Corporation Limited (State Power Utility)',
    date: 'June 2025 – July 2025',
    type: 'pdf',
    fileUrl: './assets/certificates/UPCL_Internship_Certificate_Tanishk_Sharma.pdf',
    badge: 'Government Utility Intern',
    description: 'Signed by the Superintending Engineer (IT) certifying completion of enterprise software engineering, RTDAS substation telemetry, and UUDMS database architecture.',
  },
  {
    id: 'buds',
    title: 'BUDS NGO Social Internship Completion Letter',
    issuer: 'Bal Umang Drishya Sanstha (Indian Charitable Trust)',
    date: 'June 2025 – July 2025',
    type: 'image',
    fileUrl: './assets/certificates/BUDS_NGO_Internship_Certificate_Tanishk_Sharma.jpeg',
    badge: 'Social Leadership',
    description: 'Official certification for leading remedial education, community mobilization, and digital literacy workshops for marginalized children in Dehradun.',
  },
  {
    id: 'kaggle-python',
    title: 'Certified Python Specialist',
    issuer: 'Kaggle (Alexis Cook & Colin Morris)',
    date: 'January 2026',
    type: 'image',
    fileUrl: './assets/certificates/Tanishk Sharma - Python.png',
    badge: 'Kaggle Certified',
    description: 'Demonstrating proficiency in vectorized computation, NumPy array mathematics, Pandas data transformations, and algorithm optimization.',
  },
  {
    id: 'kaggle-ml',
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle (Dan Becker & Alexis Cook)',
    date: 'January 2026',
    type: 'image',
    fileUrl: './assets/certificates/Tanishk Sharma - Intro to Machine Learning.png',
    badge: 'ML Foundations',
    description: 'Validation across decision trees, random forests, model validation metrics, underfitting/overfitting trade-offs, and gradient boosting ensembles.',
  },
  {
    id: 'futurelearn',
    title: 'Workplace Communication & Conflict De-escalation',
    issuer: 'FutureLearn & PACKT (CPD Certified)',
    date: '2024',
    type: 'pdf',
    fileUrl: './assets/certificates/FutureLearn_Handling_Difficult_Conversations_Tanishk_Sharma.pdf',
    badge: 'CPD Professional',
    description: 'Rigorous accreditation in decisive professional communication, conflict de-escalation, emotional agility, and cross-functional engineering alignment.',
  },
];

export const EvidenceAndHonors: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <section id="evidence" className="scroll-mt-24 space-y-12">
      {/* Section Header */}
      <div className="space-y-3">
        <div className="text-xs font-mono text-cyan uppercase tracking-wider font-semibold flex items-center gap-2">
          <span>03 / VERIFIED EVIDENCE & HONORS</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-content-primary tracking-tight font-sans">
          Photographic proof & official credentials.
        </h2>
        <p className="text-base text-content-secondary max-w-3xl font-sans">
          Every assertion on this portfolio is anchored in real-world verification: photographic evidence from national conference defenses, government utility authorizations, and cryptographically verified certificates.
        </p>
      </div>

      {/* ─── REAL PHOTOGRAPHIC PROOF GALLERY ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* PHOTO 1: NATIONAL COMMENDATION CEREMONY */}
        <div className="bg-surface/90 border border-line rounded-2xl p-6 sm:p-7 backdrop-blur-md space-y-5 flex flex-col justify-between group hover:border-cyan/40 transition-colors shadow-xl">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-content-muted border-b border-line pb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1.5">
                <Award size={12} />
                <span>GOVERNMENT COMMENDATION</span>
              </span>
              <span className="text-content-faint">NEW DELHI · 2024</span>
            </div>

            <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-line bg-neutral-950">
              <img
                src="./assets/images/tanishk_award_ceremony.webp"
                alt="Tanishk Sharma receiving award at Indira Gandhi National Centre for the Arts, Ministry of Culture"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = './assets/images/tanishk_award_ceremony.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded border border-white/10">
                IGNCA Ministry of Culture · UPES AI4SDG National Conference
              </div>
            </div>

            <h3 className="text-xl font-bold text-content-primary font-sans pt-1">
              Commendation at Indira Gandhi National Centre for the Arts (IGNCA)
            </h3>
            <p className="text-xs sm:text-sm text-content-secondary leading-relaxed font-sans">
              Receiving the official commendation for the <strong>VIVEKA</strong> agro-ecological decision intelligence platform before senior university leadership, institutional scientists, and Ministry of Culture delegates.
            </p>
          </div>

          <button
            onClick={() => setActiveCert(CERTIFICATES[0])}
            className="w-full py-2.5 rounded-lg bg-surface-elevated hover:bg-line text-cyan font-mono text-xs font-semibold tracking-wider transition-colors flex items-center justify-center gap-2 border border-line cursor-pointer"
          >
            <Eye size={13} />
            <span>Inspect AI4SDG Certificate Modal</span>
          </button>
        </div>

        {/* PHOTO 2: LIVE CONFERENCE PRESENTATION & SYSTEM DEFENSE */}
        <div className="bg-surface/90 border border-line rounded-2xl p-6 sm:p-7 backdrop-blur-md space-y-5 flex flex-col justify-between group hover:border-cyan/40 transition-colors shadow-xl">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-content-muted border-b border-line pb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan/10 text-cyan border border-cyan/30 font-semibold flex items-center gap-1.5">
                <Sparkles size={12} />
                <span>LIVE SYSTEM DEFENSE</span>
              </span>
              <span className="text-content-faint">UPES DEHRADUN</span>
            </div>

            <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-line bg-neutral-950">
              <img
                src="./assets/images/tanishk_conference_presentation.webp"
                alt="Tanishk Sharma presenting VIVEKA live to committee"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = './assets/images/tanishk_conference_presentation.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded border border-white/10">
                Live Technical Presentation · Vernacular Speech & Dialect Engine
              </div>
            </div>

            <h3 className="text-xl font-bold text-content-primary font-sans pt-1">
              Live Architecture Presentation & Vernacular Speech Defense
            </h3>
            <p className="text-xs sm:text-sm text-content-secondary leading-relaxed font-sans">
              Presenting VIVEKA's dual-system architecture: defending the client-side offline Service Worker cache, the Web Speech phonetic dialect adapter for Garhwali/Kumaoni dialects, and multi-LLM failover to PostgreSQL.
            </p>
          </div>

          <a
            href="https://viveka-khaki.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-lg bg-cyan hover:bg-cyan-hover text-surface-deep font-mono text-xs font-bold tracking-wider transition-colors flex items-center justify-center gap-2 shadow-md"
          >
            <ExternalLink size={13} />
            <span>Test Live Deployed System (Vercel)</span>
          </a>
        </div>
      </div>

      {/* ─── INTERACTIVE CERTIFICATE VAULT ─── */}
      <div className="space-y-6 pt-4">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <div className="text-sm font-mono text-content-primary font-bold uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={16} className="text-cyan" />
            <span>Interactive Certificate Vault (Click to Inspect)</span>
          </div>
          <span className="text-xs font-mono text-content-muted">6 VERIFIED ACCREDITATIONS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CERTIFICATES.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setActiveCert(cert)}
              className="bg-surface/80 border border-line rounded-xl p-5 space-y-3.5 hover:border-cyan/50 hover:bg-surface-elevated transition-all duration-200 cursor-pointer group shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-cyan/10 border border-cyan/30 text-cyan font-semibold">
                    {cert.badge}
                  </span>
                  <span className="text-content-faint">{cert.date}</span>
                </div>

                <h4 className="text-base font-bold text-content-primary group-hover:text-cyan transition-colors font-sans leading-snug">
                  {cert.title}
                </h4>

                <div className="text-xs font-mono text-content-muted">
                  {cert.issuer}
                </div>

                <p className="text-xs text-content-secondary leading-relaxed font-sans line-clamp-2">
                  {cert.description}
                </p>
              </div>

              <div className="pt-3 border-t border-line flex items-center justify-between text-xs font-mono text-cyan font-semibold">
                <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>View Official Document</span>
                  <FileText size={12} />
                </span>
                <span className="text-[10px] text-content-faint uppercase">{cert.type}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Dialog Viewer */}
      {activeCert && (
        <CertificateModal
          isOpen={!!activeCert}
          onClose={() => setActiveCert(null)}
          title={activeCert.title}
          issuer={activeCert.issuer}
          fileUrl={activeCert.fileUrl}
          date={activeCert.date}
        />
      )}
    </section>
  );
};
