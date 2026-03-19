import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { ExperienceSection } from "@/components/home/experience-section";
import { SkillsShowcase } from "@/components/home/skills-showcase";
import { EducationSection } from "@/components/home/education-section";
import { ContactSection } from "@/components/home/contact-section";
import { CertificationsSection } from "@/components/home/certifications-section";
import { ExtracurricularSection } from "@/components/home/extracurricular-section";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Hero />
      <AboutSection />
      <SkillsShowcase />
      <FeaturedProjects />
      <ExperienceSection />
      <CertificationsSection />
      <ExtracurricularSection />
      <EducationSection />
      <ContactSection />
    </div>
  );
}
