"use client";
import BottomNav from "@/components/BottomNav";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import Footer from "@/components/ui/Footer";
import { portfolioForJob } from "@/config/user-data/about";
import { useRef } from "react";

export default function HomePage() {
  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        sectionRefs={{
          Home: homeRef,
          About: aboutRef,
          Work: workRef,
          Projects: projectsRef,
          Skills: skillsRef,
        }}
        portfolioForJob={portfolioForJob}
      />

      <HeroSection ref={homeRef} portfolioForJob={portfolioForJob} />

      <AboutSection ref={aboutRef} />

      <ExperienceSection ref={workRef} />

      <ProjectsSection ref={projectsRef} />

      <ContactSection />

      {!portfolioForJob && <ServicesSection ref={skillsRef} />}

      <Footer portfolioForJob={portfolioForJob} />
      <BottomNav
        sectionRefs={{
          Home: homeRef,
          About: aboutRef,
          Work: workRef,
          Projects: projectsRef,
          Skills: skillsRef,
        }}
        portfolioForJob={portfolioForJob}
      />
    </div>
  );
}
