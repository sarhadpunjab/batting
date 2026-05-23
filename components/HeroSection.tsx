import Image from "next/image";
import Link from "next/link";
import animePortrait from "../src/assets/images/anime_hero_portrait_1779506150335.png";
import { FadeIn } from "../components/FadeIn";
import { ContactButton } from "../components/ContactButton";
import { Magnet } from "../components/Magnet";

export function HeroSection() {
  return (
    <section className="h-screen flex flex-col relative overflow-x-clip px-6 md:px-10">
      <FadeIn delay={0} y={-20} duration={0.7} className="z-20">
        <nav className="flex justify-between items-center w-full pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          {["Home", "About", "Price", "Projects", "Contact"].map((item) => (
            <Link
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="cursor-pointer hover:opacity-70 transition-opacity duration-200"
            >
              {item}
            </Link>
          ))}
        </nav>
      </FadeIn>

      <div className="flex-grow flex flex-col justify-center relative overflow-hidden mt-6 sm:mt-4 md:-mt-5 z-20 pointer-events-none">
        <FadeIn delay={0.15} y={40} duration={0.7}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] text-center w-full">
            Hi, i&apos;m bat
          </h1>
        </FadeIn>
      </div>

      <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10 z-20">
        <FadeIn delay={0.35} y={20} duration={0.7}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.75rem,1.4vw,1.5rem)] max-w-[280px] sm:max-w-[320px] md:max-w-[380px]">
            a graphic designer/website developer and a content creator for
            crafting striking and unforgettable projects
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20} duration={0.7}>
          <ContactButton />
        </FadeIn>
      </div>

      <FadeIn
        delay={0.6}
        y={30}
        duration={0.7}
        className="absolute inset-0 pointer-events-none flex justify-center w-full h-full"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto"
        >
          <div className="w-full relative aspect-[4/5] pointer-events-none">
            <Image
              src={animePortrait}
              alt="Jack Portrait"
              fill
              className="object-contain object-bottom pointer-events-none"
              priority
              referrerPolicy="no-referrer"
            />
          </div>
        </Magnet>
      </FadeIn>
    </section>
  );
}
