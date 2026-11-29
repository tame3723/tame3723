import React from 'react';
import { HeroShowcase } from '../components/HeroShowcase';
import { ProjectGrid } from '../components/ProjectGrid';
import { Timeline } from '../components/Timeline';
import { GallerySection } from '../components/GallerySection';
import { SkillList } from '../components/SkillList';
import { AboutAndEducation } from '../components/AboutAndEducation';
import { Contact } from '../components/Contact';
import { projectsData } from '../data/projects';
import { experienceData } from '../data/experience';
import { skillsData } from '../data/skills';

export const Home: React.FC = () => {
  return (
    <div className="bg-obsidian text-lighttext">
      {/* Dark textured Hero / About Me */}
      <HeroShowcase />

      {/* Sheet 1: Warm Sandstone overlapping sheet for Projects */}
      <div className="light-sheet-band relative z-10 text-darkink">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
          <ProjectGrid projects={projectsData} />
        </div>
      </div>

      {/* Dark Textured Band: Experience & Skills */}
      <div className="dark-grid-band relative z-10 text-lighttext">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 py-20 sm:py-24 space-y-20">
          <Timeline experiences={experienceData} />
          <SkillList skillGroups={skillsData} />
        </div>
      </div>

      {/* Sheet 2: Warm Sandstone overlapping sheet for Gallery & Credentials Tree */}
      <div className="light-sheet-band relative z-10 text-darkink">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
          <GallerySection />
        </div>
      </div>

      {/* Dark Textured Band: Education & Contact */}
      <div className="dark-grid-band relative z-10 text-lighttext">
        <div className="max-w-[1180px] mx-auto px-6 sm:px-10 py-20 sm:py-24 space-y-20">
          <AboutAndEducation />
          <Contact />
        </div>
      </div>
    </div>
  );
};
