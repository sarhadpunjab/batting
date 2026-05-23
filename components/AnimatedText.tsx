"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

function Char({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="absolute opacity-0">{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export function AnimatedText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const container = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(" ");
  let charIndex = 0;
  const totalChars = text.replace(/\s/g, "").length;

  return (
    <p
      ref={container}
      className={className + " flex flex-wrap justify-center overflow-hidden"}
    >
      {words.map((word, i) => {
        return (
          <span key={`w_${i}`} className="mr-[0.25em] inline-block">
            {word.split("").map((char, j) => {
              const start = charIndex / totalChars;
              const end = start + 1 / totalChars;
              charIndex++;
              return (
                <Char
                  key={`c_${j}`}
                  progress={scrollYProgress}
                  range={[start, end]}
                >
                  {char}
                </Char>
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
