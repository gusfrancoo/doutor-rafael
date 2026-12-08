import { AboutDoctor } from "@/components/site/AboutDoctor";
import { AppointmentInfo } from "@/components/site/AppointmentInfo";
import { CareAreas } from "@/components/site/CareAreas";
import { Contact } from "@/components/site/Contact";
import { ConsultationSteps } from "@/components/site/ConsultationSteps";
import { Faq } from "@/components/site/Faq";
import { Hero } from "@/components/site/Hero";
import { SectionReveal } from "@/components/site/SectionReveal";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

export default function HomePage() {
  return (
    <div id="inicio">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo">
        <Hero />
        <AboutDoctor />
        <CareAreas />
        <ConsultationSteps />
        <AppointmentInfo />
        <Faq />
        <Contact />
        <SectionReveal />
      </main>

      <SiteFooter />
    </div>
  );
}
