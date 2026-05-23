import { Navbar } from "../../components/Navbar";
import { ContactButton } from "../../components/ContactButton";
import { FadeIn } from "../../components/FadeIn";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section className="flex-grow flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 pb-20">
        <FadeIn>
          <div className="flex flex-col items-center gap-8">
            <h1 className="hero-heading font-black uppercase text-[clamp(2.5rem,8vw,120px)] text-center leading-none">
              Let&apos;s talk
            </h1>
            <p className="text-[#D7E2EA] font-light text-[clamp(1.2rem,3vw,2rem)] tracking-wide">
              Phone:{" "}
              <a
                href="tel:+923350506161"
                className="font-medium hover:text-white transition-colors"
              >
                +923350506161
              </a>
            </p>
            <ContactButton />
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
