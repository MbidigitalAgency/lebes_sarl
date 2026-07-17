import ApproachSection from "@/components/Service/ApproachSection";
import KeyProjectsSection from "@/components/Service/KeyProjectsSection";
import ServicesCTA from "@/components/Service/ServicesCTA";
import ServicesHero from "@/components/Service/ServicesHero";
import ServicesOverview from "@/components/Service/ServicesOverview";
import WhyChooseUsSection from "@/components/Service/WhyChooseUsSection";


export default function Services() {
  return (
    <>
      <ServicesHero />
      <ServicesOverview />
      <ApproachSection />
      <KeyProjectsSection />
      <WhyChooseUsSection />
      <ServicesCTA />
    </>
  );
}