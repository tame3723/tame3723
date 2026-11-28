import React from 'react';
import { ModernHero } from '../components/ModernHero';
import { SectionHeader } from '../components/SectionHeader';
import { FeaturedProject } from '../components/FeaturedProject';
import { ProjectCard } from '../components/ProjectCard';
import { Timeline } from '../components/Timeline';
import { EvidenceAndHonors } from '../components/EvidenceAndHonors';
import { AboutSection } from '../components/AboutSection';
import { TechDomains } from '../components/TechDomains';
import { Education } from '../components/Education';
import { Achievements } from '../components/Achievements';
import { Contact } from '../components/Contact';
import { projectsData } from '../data/projects';
import { experienceData } from '../data/experience';
import { skillsData } from '../data/skills';
import { achievementsData } from '../data/achievements';

export const Home: React.FC = () => {
  const featured = projectsData.find((p) => p.featured) || projectsData[0];
  const supporting = projectsData.filter((p) => !p.featured);

  return (
    <div className="portfolio-page bg-surface-deep text-content-primary min-h-screen relative z-10 font-sans">
      {/* ─── MODERN HIGH-IMPACT HERO SECTION (Natural Scroll, Zero Lag) ─── */}
      <ModernHero />

      <main className="max-w-6xl mx-auto px-6 space-y-28 py-16">
        {/* 01 — VERIFIED SYSTEMS (THE CORE 4) */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <SectionHeader
            index="01"
            title="VERIFIED SYSTEMS"
            subtitle="Four evidence-backed implementations: VIVEKA dual-engine intelligence platform, UPCL enterprise power infrastructure, TechSphere NLP engine, and Graph Coloring discrete visualizer."
          />

          <div className="space-y-8">
            {/* Flagship System: VIVEKA */}
            <FeaturedProject project={featured} />

            {/* Supporting Verified Systems Grid: UUDMS (UPCL), TechSphere, Graph Coloring */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supporting.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx + 1} />
              ))}
            </div>
          </div>
        </section>

        {/* 02 — WORK EXPERIENCE */}
        <section id="experience" className="scroll-mt-24">
          <SectionHeader
            index="02"
            title="WORK & SOCIAL EXPERIENCE"
            subtitle="Hands-on engineering exposure across state power utility infrastructure (UPCL) and community social leadership (BUDS NGO)."
          />
          <Timeline experiences={experienceData} />
        </section>

        {/* 03 — PHOTOGRAPHIC EVIDENCE & HONORS */}
        <EvidenceAndHonors />

        {/* 04 — TECHNICAL DEPTH / SKILLS */}
        <section id="skills" className="scroll-mt-24">
          <SectionHeader
            index="04"
            title="TECHNICAL DEPTH & DOMAINS"
            subtitle="Structured proficiencies across Core Languages, Machine Learning, Backend Engineering, Aerospace Minor, and Professional Communication."
          />
          <TechDomains skillGroups={skillsData} />
        </section>

        {/* 05 — ABOUT */}
        <section id="about" className="scroll-mt-24">
          <SectionHeader
            index="05"
            title="ABOUT TANISHK SHARMA"
            subtitle="From Jodhpur to Gurugram to UPES Dehradun: combining data science, software systems, and aerospace engineering."
          />
          <AboutSection />
        </section>

        {/* 06 — ACADEMICS & RECOGNITIONS */}
        <section id="education" className="scroll-mt-24">
          <SectionHeader
            index="06"
            title="ACADEMICS & HONORS"
            subtitle="Academic credentials, departmental rank standing, and verified institutional commendations."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <Education />
            </div>

            <div className="lg:col-span-6">
              <Achievements achievements={achievementsData} />
            </div>
          </div>
        </section>
      </main>

      {/* 07 — CONTACT */}
      <Contact />
    </div>
  );
};
