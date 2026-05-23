import Link from "next/link";
import { FadeIn } from "./FadeIn";

export function Navbar() {
  return (
    <FadeIn
      delay={0}
      y={-20}
      duration={0.7}
      className="z-20 w-full px-6 md:px-10"
    >
      <nav className="flex justify-between items-center w-full pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
        <Link
          href="/"
          className="cursor-pointer hover:opacity-70 transition-opacity duration-200"
        >
          Home
        </Link>
        <Link
          href="/about"
          className="cursor-pointer hover:opacity-70 transition-opacity duration-200"
        >
          About
        </Link>
        <Link
          href="/price"
          className="cursor-pointer hover:opacity-70 transition-opacity duration-200"
        >
          Price
        </Link>
        <Link
          href="/projects"
          className="cursor-pointer hover:opacity-70 transition-opacity duration-200"
        >
          Projects
        </Link>
        <Link
          href="/contact"
          className="cursor-pointer hover:opacity-70 transition-opacity duration-200"
        >
          Contact
        </Link>
      </nav>
    </FadeIn>
  );
}
