import * as React from "react";

import { Navbar } from "../src/components/sections/Navbar";
import { HeroSection } from "../src/sections/HeroSection";
import { AboutSection } from "../src/sections/AboutSection";
import { SkillsSection } from "../src/sections/SkillsSection";
import { EducationSection } from "../src/sections/EducationSection";
import { ProjectsSection } from "../src/sections/ProjectsSection";
import { ExperienceSection } from "../src/sections/ExperienceSection";
import ContactSection from "../src/sections/ContactSection";
import { FooterSection } from "../src/sections/FooterSection";
function ClientShell({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}


export default function Home() {
  return (
    <ClientShell>
      <div className="min-h-screen">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <EducationSection />
          <ProjectsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <FooterSection />
      </div>
    </ClientShell>
  );
}
