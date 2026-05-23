import { HeroSection } from "../components/HeroSection";
import { MarqueeSection } from "../components/MarqueeSection";
import { AboutSection } from "../components/AboutSection";
import { ServicesSection } from "../components/ServicesSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactButton } from "../components/ContactButton";
import { FadeIn } from "../components/FadeIn";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />

      {/* Contact Section at the end just to have a smooth finish */}
      <footer
        id="contact"
        className="bg-[#0C0C0C] text-[#D7E2EA] pt-10 pb-20 flex flex-col items-center justify-center -mt-10 z-20 relative"
      >
        <FadeIn>
          <div className="flex flex-col items-center gap-6">
            <h2 className="hero-heading font-black uppercase text-[clamp(2rem,6vw,80px)] text-center leading-none pb-2">
              Let&apos;s talk
            </h2>
            <ContactButton />
          </div>
        </FadeIn>
      </footer>
    </>
  );
}
