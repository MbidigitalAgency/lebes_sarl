import ContactCards from "@/components/Contact/ContactCards";
import ContactFAQ from "@/components/Contact/ContactFAQ";
import ContactFormMap from "@/components/Contact/ContactFormMap";
import ContactHero from "@/components/Contact/ContactHero";
import ContactSocial from "@/components/Contact/ContactSocial";


export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactCards />
      <ContactFormMap />  
      <ContactFAQ />
      <ContactSocial />
    </>
  );
}