import PartnersSection from "@/components/Project/PartnersSection";
import ProjectsCTA from "@/components/Project/ProjectsCTA";
import ProjectsGrid from "@/components/Project/ProjectsGrid";
import ProjectsHero from "@/components/Project/ProjectsHero";
import ProjectStats from "@/components/Project/ProjectStats";
import TestimonialsSection from "@/components/Project/TestimonialsSection";

export default function Projets() {
  return (
    <>
      <ProjectsHero />
      <ProjectsGrid />
      <ProjectStats />
      <PartnersSection />
      <TestimonialsSection />
      <ProjectsCTA />
    </>
  );
}