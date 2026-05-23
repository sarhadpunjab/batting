"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { LiveProjectButton } from "./LiveProjectButton";
import { FadeIn } from "./FadeIn";

interface Project {
  num: string;
  name: string;
  category: string;
  col1img1: string;
  col1img2: string;
  col2img: string;
}

const projects: Project[] = [
  {
    num: "01",
    name: "Nextlevel Studio",
    category: "Client",
    col1img1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1img2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2img:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85",
  },
  {
    num: "02",
    name: "Aura Brand Identity",
    category: "Personal",
    col1img1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
    col1img2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
    col2img:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
  },
  {
    num: "03",
    name: "Solaris Digital",
    category: "Client",
    col1img1:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85",
    col1img2:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85",
    col2img:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85",
  },
];

function Card({
  project,
  index,
  totalCards,
  progress,
}: {
  project: Project;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}) {
  const scale = useTransform(
    progress,
    [0, 1],
    [1, 1 - (totalCards - 1 - index) * 0.03],
  );

  return (
    <div
      className="h-[85vh] sm:h-auto flex items-start justify-center sticky top-24 md:top-32"
      style={{ marginTop: index === 0 ? 0 : "8vh" }}
    >
      <motion.div
        style={{ scale, top: `calc(10% + ${index * 28}px)` }}
        className="w-full max-w-6xl origin-top rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 md:gap-8 overflow-hidden shadow-2xl relative"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 lg:gap-0">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 text-[#D7E2EA]">
            <span className="font-black leading-none text-[clamp(2.5rem,8vw,140px)]">
              {project.num}
            </span>
            <div className="flex flex-col">
              <span className="font-light uppercase tracking-widest text-[10px] sm:text-xs md:text-sm opacity-70">
                {project.category}
              </span>
              <span className="font-medium uppercase text-[clamp(1.2rem,3vw,2.5rem)] leading-none mt-1">
                {project.name}
              </span>
            </div>
          </div>
          <div className="self-start lg:self-auto hidden sm:block">
            <LiveProjectButton />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full h-[60vh] sm:h-auto">
          <div className="flex flex-col gap-2 sm:gap-4 w-full sm:w-[40%]">
            <div className="relative w-full h-[30%] sm:h-[clamp(130px,16vw,230px)] rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden bg-[#1A1A1A]">
              <Image
                src={project.col1img1}
                alt={`${project.name} preview 1`}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="relative w-full h-[70%] sm:h-[clamp(160px,22vw,340px)] rounded-[20px] sm:rounded-[30px] md:rounded-[40px] overflow-hidden bg-[#1A1A1A]">
              <Image
                src={project.col1img2}
                alt={`${project.name} preview 2`}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
          <div className="hidden sm:block relative w-full sm:w-[60%] h-full sm:h-auto min-h-[300px] rounded-[30px] sm:rounded-[40px] md:rounded-[60px] overflow-hidden bg-[#1A1A1A] flex-grow">
            <Image
              src={project.col2img}
              alt={`${project.name} preview 3`}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
          {/* Mobile view bottom button */}
          <div className="sm:hidden flex justify-center mt-2 pb-2">
            <LiveProjectButton />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 flex flex-col items-center shadow-[0_-15px_30px_rgba(0,0,0,0.5)]"
    >
      <FadeIn
        delay={0}
        y={40}
        className="w-full flex justify-center mb-16 sm:mb-20 md:mb-28"
      >
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none pt-4 pb-2">
          Project
        </h2>
      </FadeIn>

      <div
        ref={containerRef}
        className="w-full max-w-6xl flex flex-col relative pb-[10vh]"
      >
        {projects.map((project, i) => {
          const targetScale = 1 - (projects.length - 1 - i) * 0.05;

          return (
            <Card
              key={i}
              project={project}
              index={i}
              totalCards={projects.length}
              progress={scrollYProgress}
            />
          );
        })}
      </div>
    </section>
  );
}
