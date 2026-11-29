import React, { useState } from 'react';
import { Award, ExternalLink, FileText, X, Maximize2 } from 'lucide-react';
import { CertificateModal } from './CertificateModal';
import { Reveal } from './Reveal';

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  type: 'pdf' | 'image';
  fileUrl: string;
  badge: string;
  summary: string;
}

interface GalleryPhoto {
  id: string;
  src: string;
  fallback: string;
  title: string;
  caption: string;
  tag: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'ignca-award',
    src: './assets/images/tanishk_award_ceremony.webp',
    fallback: './assets/images/tanishk_award_ceremony.jpg',
    tag: 'IGNCA · New Delhi',
    title: 'AI4SDG Navonmesa Commendation',
    caption:
      'Receiving the Certificate of Achievement at the Indira Gandhi National Centre for the Arts (Ministry of Culture), New Delhi.',
  },
  {
    id: 'conference-demo',
    src: './assets/images/tanishk_conference_presentation.webp',
    fallback: './assets/images/tanishk_conference_presentation.jpg',
    tag: 'IGNCA · New Delhi',
    title: 'Presenting VIVEKA Live',
    caption:
      'Demonstrating the vernacular speech pipeline, offline Service Worker, and Supabase failover architecture at IGNCA, New Delhi.',
  },
];

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ai4sdg',
    title: 'AI4SDG Navonmesa Commendation',
    issuer: 'UPES & IGNCA (Ministry of Culture)',
    date: 'Nov 2026',
    type: 'pdf',
    fileUrl: './assets/certificates/AI4SDG_Navonmesa_Certificate_Tanishk_Sharma.pdf',
    badge: 'Conference',
    summary: 'Awarded for VIVEKA decision intelligence platform.',
  },
  {
    id: 'upcl',
    title: 'UPCL Technical Internship',
    issuer: 'Uttarakhand Power Corp. Ltd. (O/o-SE IT)',
    date: 'Jun–Jul 2026',
    type: 'pdf',
    fileUrl: './assets/certificates/UPCL_Internship_Certificate_Tanishk_Sharma.pdf',
    badge: 'Internship',
    summary: 'UUDMS Django backend, schemas & RBAC security.',
  },
  {
    id: 'sec-top-5',
    title: 'Science Engineering Connect (Vth Rank)',
    issuer: 'UPES Applied Science Cluster',
    date: '2024–25',
    type: 'pdf',
    fileUrl: './assets/certificates/SEC_Top5_Certificate_of_Excellence_Tanishk_Sharma.pdf',
    badge: 'Top 5',
    summary: 'Vth rank in B.Tech CSE First Year.',
  },
  {
    id: 'userc-class12',
    title: 'USERC Appreciation (2nd in School)',
    issuer: 'USERC, DIT University & Divya Himgiri',
    date: '2024',
    type: 'pdf',
    fileUrl: './assets/certificates/USERC_2nd_Position_Class12_Certificate_Tanishk_Sharma.pdf',
    badge: 'State Award',
    summary: '2nd Position in 12th (Science) at DIS Riverside.',
  },
  {
    id: 'buds',
    title: 'BUDS NGO Social Internship',
    issuer: 'Bal Umang Drishya Sanstha',
    date: 'Jun–Jul 2025',
    type: 'image',
    fileUrl: './assets/certificates/BUDS_NGO_Internship_Certificate_Tanishk_Sharma.jpeg',
    badge: 'Social Work',
    summary: 'Remedial education & 349-child field dataset.',
  },
  {
    id: 'futurelearn',
    title: 'Handling Difficult Conversations (CPD)',
    issuer: 'FutureLearn & PACKT',
    date: 'Sep 2026',
    type: 'pdf',
    fileUrl: './assets/certificates/FutureLearn_Handling_Difficult_Conversations_Tanishk_Sharma.pdf',
    badge: 'CPD',
    summary: 'Assertive communication & conflict de-escalation.',
  },
  {
    id: 'kaggle-python',
    title: 'Python Specialist Certification',
    issuer: 'Kaggle',
    date: 'Jan 2026',
    type: 'image',
    fileUrl: './assets/certificates/Tanishk Sharma - Python.png',
    badge: 'Kaggle',
    summary: 'Idiomatic Python, structures & API wrangling.',
  },
  {
    id: 'kaggle-ml',
    title: 'Intro to Machine Learning',
    issuer: 'Kaggle',
    date: 'Jan 2026',
    type: 'image',
    fileUrl: './assets/certificates/Tanishk Sharma - Intro to Machine Learning.png',
    badge: 'Kaggle',
    summary: 'Decision trees, random forests & validation.',
  },
  {
    id: 'sof-olympiads',
    title: 'SOF Olympiad Merit (IEO & NSO)',
    issuer: 'Science Olympiad Foundation & British Council',
    date: '2020',
    type: 'pdf',
    fileUrl: './assets/certificates/SOF_IEO_NSO_Merit_Certificates_Tanishk_Sharma.pdf',
    badge: 'Olympiad',
    summary: 'Zonal Rank 205 (IEO) & Zonal Rank 254 (NSO).',
  },
  {
    id: 'dis-graduation',
    title: 'Class XII Graduation Certificate',
    issuer: 'Doon International School Riverside',
    date: 'Mar 2024',
    type: 'pdf',
    fileUrl: './assets/certificates/DIS_Class_XII_Graduation_Certificate_Tanishk_Sharma.pdf',
    badge: 'Academic',
    summary: 'Senior Secondary Science graduation credential.',
  },
];

export const GallerySection: React.FC = () => {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section id="gallery" className="scroll-mt-24 space-y-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-saffron-deep">
          <span className="w-[22px] h-px bg-saffron-deep" />
          <span>05 / Gallery &amp; Credentials</span>
        </div>
        <h2 className="font-display text-[clamp(34px,5.2vw,58px)] font-semibold tracking-[-0.065em] leading-[0.98] text-darkink">
          MOMENTS &amp; <span className="text-saffron-deep">CERTIFICATIONS.</span>
        </h2>
      </div>

      {/* Photo Pair */}
      <Reveal>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className={`${
                index === 0 ? 'md:col-span-7' : 'md:col-span-5'
              } group text-left light-sheet-tile rounded-[5px] p-2.5 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between cursor-pointer`}
            >
              <div className="relative w-full aspect-[4/3] rounded-[3px] overflow-hidden bg-sheet-muted">
                <img
                  src={photo.src}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = photo.fallback;
                  }}
                  alt={photo.title}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute top-2.5 right-2.5 p-1.5 rounded-[2px] bg-white/90 text-darkink opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 size={12} />
                </span>
              </div>

              <div className="p-2 pt-3 space-y-0.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-saffron-deep font-semibold">
                  {photo.tag}
                </div>
                <h3 className="font-display text-base font-bold text-darkink">
                  {photo.title}
                </h3>
                <p className="text-xs text-darkink-muted leading-snug">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </Reveal>

      {/* Vertical Spine Certificate Tree (inspired by portfolio-one-pi-41.vercel.app) */}
      <div className="max-w-[860px] relative pl-7 sm:pl-12 pt-2">
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-px bg-gradient-to-b from-saffron-deep/60 via-darkink/20 to-transparent"
        />

        <div className="space-y-2.5">
          {CERTIFICATES.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.015}>
              <div className="relative">
                {/* Branch Dot & Horizontal Stem */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] sm:-left-[37px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-sheet border-2 border-saffron-deep"
                />
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -left-[27px] top-1/2 w-[27px] h-px bg-darkink/20"
                />

                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="w-full text-left light-sheet-tile rounded-[4px] px-4 py-3 transition-all duration-150 hover:translate-x-1 cursor-pointer group flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-saffron-deep/10 text-saffron-deep flex items-center justify-center shrink-0 group-hover:bg-saffron-deep group-hover:text-white transition-colors">
                      {cert.type === 'pdf' ? <FileText size={13} /> : <Award size={13} />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-xs sm:text-[14px] font-semibold text-darkink group-hover:text-saffron-deep transition-colors truncate">
                          {cert.title}
                        </h4>
                        <span className="px-1.5 py-0.5 rounded-[2px] bg-darkink/[0.06] text-darkink-muted font-mono text-[9px] uppercase shrink-0">
                          {cert.badge}
                        </span>
                      </div>
                      <div className="text-[11px] text-darkink-muted truncate">
                        {cert.issuer} · {cert.summary}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="hidden sm:inline font-mono text-[10px] text-darkink-faint">
                      {cert.date}
                    </span>
                    <ExternalLink
                      size={13}
                      className="text-darkink-faint group-hover:text-saffron-deep transition-colors"
                    />
                  </div>
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Photo Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-sheet rounded-[6px] border border-darkink/20 p-3 sm:p-4 shadow-2xl space-y-3 text-darkink"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-saffron-deep font-semibold">
                  {lightboxPhoto.tag}
                </span>
                <h4 className="font-display text-base font-bold text-darkink">
                  {lightboxPhoto.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                className="p-2 rounded-[3px] bg-darkink/5 hover:bg-darkink/10 text-darkink-muted hover:text-darkink transition-colors cursor-pointer"
                aria-label="Close photo"
              >
                <X size={16} />
              </button>
            </div>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="w-full max-h-[75vh] object-contain rounded-[4px] bg-black/5"
            />
            <p className="text-xs text-darkink-muted px-2 pb-1">{lightboxPhoto.caption}</p>
          </div>
        </div>
      )}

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
