import React from 'react';
import { FluidScrollLanding } from '../components/FluidScrollLanding';
import { SectionHeader } from '../components/SectionHeader';
import { FeaturedProject } from '../components/FeaturedProject';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectArchive } from '../components/ProjectArchive';
import { Timeline } from '../components/Timeline';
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
  const supporting = projectsData.filter((p) => !p.featured && !p.archived);

  return (
    <div className="portfolio-page bg-surface-deep text-content-primary min-h-screen relative z-10">
      {/* Continuous Fluid Scroll Landing */}
      <FluidScrollLanding />

      <main className="max-w-6xl mx-auto px-6 space-y-32 py-20">
        {/* 01 — WORK */}
        <section id="work" className="scroll-mt-24">
          <SectionHeader
            index="01"
            title="SELECTED WORK"
            subtitle="Evidence-grounded decision intelligence, predictive machine learning ensembles, algorithmic benchmarking, and enterprise utility infrastructure."
          />

          <div className="space-y-8">
            {/* Featured Hero System */}
            <FeaturedProject project={featured} />

            {/* Supporting Systems Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supporting.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx + 1} />
              ))}
            </div>

            {/* Collapsible Archive for Secondary Work */}
            <ProjectArchive projects={projectsData} />
          </div>
        </section>

        {/* 02 — EXPERIENCE */}
        <section id="experience" className="scroll-mt-24">
          <SectionHeader
            index="02"
            title="EXPERIENCE"
            subtitle="Hands-on engineering exposure across state power utility infrastructure and data operations."
          />
          <Timeline experiences={experienceData} />
        </section>

        {/* 03 — ABOUT */}
        <section id="about" className="scroll-mt-24">
          <SectionHeader
            index="03"
            title="ABOUT"
          />
          <AboutSection />
        </section>

        {/* 04 — SKILLS / TECHNICAL */}
        <section id="skills" className="scroll-mt-24">
          <SectionHeader
            index="04"
            title="TECHNICAL DEPTH"
            subtitle="Core technical proficiencies structured across specialized computing domains."
          />
          <TechDomains skillGroups={skillsData} />
        </section>

        {/* 05 — EDUCATION & HONORS */}
        <section id="education" className="scroll-mt-24">
          <SectionHeader
            index="05"
            title="ACADEMICS & HONORS"
            subtitle="Academic credentials, departmental rank standing, and verified commendations."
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

      {/* 06 — CONTACT */}
      <Contact />
    </div>
  );
};
