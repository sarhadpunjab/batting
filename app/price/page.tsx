import { Navbar } from "../../components/Navbar";
import { FadeIn } from "../../components/FadeIn";

export default function PricePage() {
  return (
    <>
      <Navbar />
      <section className="min-h-[80vh] flex flex-col items-center justify-center px-5 sm:px-8 md:px-10">
        <FadeIn delay={0} y={40}>
          <h1 className="hero-heading font-black uppercase text-[clamp(3rem,10vw,140px)] leading-none text-center">
            Pricing
          </h1>
        </FadeIn>
        <FadeIn delay={0.2} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide mt-8 text-center text-[clamp(1rem,2vw,1.5rem)]">
            Custom plans and pricing coming soon. Check back later!
          </p>
        </FadeIn>
      </section>
    </>
  );
}
