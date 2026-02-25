"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Navigation from "@/components/ui/Navigation";
import Preloader from "@/components/ui/Preloader";
import CustomCursor from "@/components/ui/CustomCursor";
import Hero from "@/components/sections/Hero";
import MetricsMarquee from "@/components/sections/MetricsMarquee";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Expertise from "@/components/sections/Expertise";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import LogosMarquee from "@/components/sections/LogosMarquee";
import Quote from "@/components/sections/Quote";
import Credentials from "@/components/sections/Credentials";
import Footer from "@/components/sections/Footer";

// Dynamically import heavy WebGL canvas — SSR disabled
const WebGLScene = dynamic(() => import("@/components/canvas/WebGLScene"), { ssr: false });

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  useEffect(() => {
    if (preloaderDone) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
  }, [preloaderDone]);

  return (
    <>
      {/* Custom dual-ring cursor */}
      <CustomCursor />

      {/* Preloader */}
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Three.js WebGL scene — persistent, fixed behind everything */}
      <WebGLScene />

      {/* Film grain / noise overlay */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          opacity: 0.028,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px 256px",
        }}
      />

      {/* Navigation */}
      <div style={{ position: "relative", zIndex: 500 }}>
        <Navigation />
      </div>

      {/* Main page content */}
      <main style={{ position: "relative", zIndex: 10 }}>
        <Hero />
        <MetricsMarquee />
        <About />
        <Experience />
        <Expertise />
        <Projects />
        <TechStack />
        <LogosMarquee />
        <Quote />
        <Credentials />
        <Footer />
      </main>
    </>
  );
}
