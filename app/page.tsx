import { Hero } from "@/components/home/hero";
import { AboutSection } from "@/components/home/about-section";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { ExperienceSection } from "@/components/home/experience-section";
import { SkillsShowcase } from "@/components/home/skills-showcase";
import { EducationSection } from "@/components/home/education-section";
import { ContactSection } from "@/components/home/contact-section";
import { CertificationsSection } from "@/components/home/certifications-section";
import { ExtracurricularSection } from "@/components/home/extracurricular-section";
import { StarsCanvas } from "@/components/star-background";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
        <StarsCanvas />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Hero />

        <div className="relative border-t border-white/8 bg-background/45 backdrop-blur-[1.5px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/3 via-transparent to-background/35" />
          <div className="relative">
            <AboutSection />
          </div>
        </div>

        <div className="relative border-t border-white/6 bg-background/30 backdrop-blur-[1px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-background/15 to-background/30" />
          <div className="relative">
            <SkillsShowcase />
          </div>
        </div>

        <div className="relative border-t border-white/8 bg-background/45 backdrop-blur-[1.5px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/3 via-transparent to-background/35" />
          <div className="relative">
            <FeaturedProjects />
          </div>
        </div>

        <div className="relative border-t border-white/6 bg-background/30 backdrop-blur-[1px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-background/15 to-background/30" />
          <div className="relative">
            <ExperienceSection />
          </div>
        </div>

        <div className="relative border-t border-white/8 bg-background/45 backdrop-blur-[1.5px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/3 via-transparent to-background/35" />
          <div className="relative">
            <CertificationsSection />
          </div>
        </div>

        <div className="relative border-t border-white/6 bg-background/30 backdrop-blur-[1px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-background/15 to-background/30" />
          <div className="relative">
            <ExtracurricularSection />
          </div>
        </div>

        <div className="relative border-t border-white/8 bg-background/45 backdrop-blur-[1.5px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/3 via-transparent to-background/35" />
          <div className="relative">
            <EducationSection />
          </div>
        </div>

        <div className="relative border-t border-white/6 bg-background/30 backdrop-blur-[1px]">
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent via-background/15 to-background/30" />
          <div className="relative">
            <ContactSection />
          </div>
        </div>
      </div>
    </div>
  );
}
