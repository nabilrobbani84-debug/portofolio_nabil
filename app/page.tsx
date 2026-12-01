"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import FloatingNav from "@/components/FloatingNav";

const BackgroundDigitalHuman = dynamic(
  () => import("@/components/digital-human/BackgroundDigitalHuman"),
  { ssr: false }
);

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)] selection:bg-[var(--accent)]/25 selection:text-[var(--fg)]">
      <BackgroundDigitalHuman />

      <div className="relative z-10">
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Certifications />
        </main>
        <Footer />
      </div>

      <FloatingNav />
    </div>
  );
}
