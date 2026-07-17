import AboutSection from "@/components/Hero/AboutSection";
import CTASection from "@/components/Hero/CTASection";
import Hero from "@/components/Hero/Hero";
import OurthemeSection from "@/components/Hero/OurthemeSection";
import ProjectsShowcaseSection from "@/components/Hero/ProjectsShowcaseSection";
import ServicesListSection from "@/components/Hero/ServicesListSection";
import ServicesSection from "@/components/Hero/ServicesSection";
import StatsSection from "@/components/Hero/StatsSection";
import TravauxRecentSection from "@/components/Hero/TravauxRecentSection";


export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
        <StatsSection />
      <AboutSection />
      {/* <ServicesSection />  */}
      <OurthemeSection/>
      <ServicesListSection />     
      {/* <ProjectsShowcaseSection /> */}
          <CTASection />
    </div>
  );
}
