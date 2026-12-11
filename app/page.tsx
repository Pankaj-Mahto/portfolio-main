"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ScrollProvider } from "@/components/ScrollManager";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import ChapterRail from "@/components/ChapterRail";
import Navbar from "@/components/Navbar";
import Marquee from "@/components/Marquee";
import Footer from "@/components/Footer";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Process from "@/sections/Process";
import Experience from "@/sections/Experience";
import Contact from "@/sections/Contact";

const GlobalScene = dynamic(() => import("@/components/three/GlobalScene"), {
  ssr: false,
});

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = loaded ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loaded]);

  return (
    <ScrollProvider>
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <Cursor />
      <ScrollProgress />
      <ChapterRail />
      <Navbar />
      <GlobalScene />

      <div className="fx-vignette" aria-hidden="true" />
      <div className="fx-scanlines" aria-hidden="true" />

      <main className="relative z-10">
        <Hero />
        <Marquee items={["IMMERSIVE", "INTERACTIVE", "EXPERIMENTAL", "WEBGL", "MOTION", "3D"]} />
        <About />
        <Marquee items={["REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "MONGODB", "THREE.JS"]} />
        <Skills />
        <Projects />
        <Marquee items={["SELECTED", "WORK", "CASES", "STUDIES", "EXPERIMENTS"]} />
        <Process />
        <Experience />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </ScrollProvider>
  );
}
