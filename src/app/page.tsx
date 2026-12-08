import { PortfolioFooter } from "@/components/layout/PortfolioFooter";
import { PortfolioNavigation } from "@/components/layout/PortfolioNavigation";
import {
  AboutSection,
  AchievementsSection,
  CertificatesSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/sections/PortfolioSections";
import { HeroSection } from "@/components/sections/HeroSection";

export default function Home() {
  return (
    <>
      <PortfolioNavigation />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <AchievementsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </>
  );
}
