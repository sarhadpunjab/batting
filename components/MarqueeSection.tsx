"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const images = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

const row1 = images.slice(0, 11);
const row2 = images.slice(11, 21);

// Tripled lists to ensure seamless feeling wrapper
const tRow1 = [...row1, ...row1, ...row1, ...row1];
const tRow2 = [...row2, ...row2, ...row2, ...row2];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef1 = useRef<HTMLDivElement>(null);
  const scrollRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;
    let currentScroll = window.scrollY;

    const onScroll = () => {
      currentScroll = window.scrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const updatePosition = () => {
      if (sectionRef.current && scrollRef1.current && scrollRef2.current) {
        const sectionTop = sectionRef.current.offsetTop;
        const offset = (currentScroll - sectionTop + window.innerHeight) * 0.3;

        scrollRef1.current.style.transform = `translateX(${offset - 400}px)`;
        scrollRef2.current.style.transform = `translateX(${-offset - 200}px)`;
      }
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    updatePosition();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden flex flex-col gap-3"
    >
      <div
        className="w-[300vw] flex"
        style={{ willChange: "transform" }}
        ref={scrollRef1}
      >
        <div className="flex gap-3 ml-[-100vw]">
          {tRow1.map((src, i) => (
            <div
              key={`r1_${i}`}
              className="w-[280px] sm:w-[340px] md:w-[420px] h-[180px] sm:h-[220px] md:h-[270px] relative flex-shrink-0 rounded-2xl overflow-hidden bg-[#1A1A1A]"
            >
              <Image
                src={src}
                alt="Marquee image"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>
      <div
        className="w-[300vw] flex"
        style={{ willChange: "transform" }}
        ref={scrollRef2}
      >
        <div className="flex gap-3">
          {tRow2.map((src, i) => (
            <div
              key={`r2_${i}`}
              className="w-[280px] sm:w-[340px] md:w-[420px] h-[180px] sm:h-[220px] md:h-[270px] relative flex-shrink-0 rounded-2xl overflow-hidden bg-[#1A1A1A]"
            >
              <Image
                src={src}
                alt="Marquee image"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
