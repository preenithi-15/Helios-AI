"use client";

import { useState, useEffect } from "react";
import Hero             from "@/components/sections/Hero";
import Features          from "@/components/sections/Features";
import PlatformImpact    from "@/components/sections/PlatformImpact";
import Pricing           from "@/components/sections/Pricing";
import FAQ               from "@/components/sections/FAQ";
import Contact           from "@/components/sections/Contact";
import Footer            from "@/components/layout/Footer";
import ScrollToTop       from "@/components/ui/ScrollToTop";
import OrbCenterpiece    from "@/components/ui/OrbCenterpiece";
import DemoModal         from "@/components/ui/DemoModal";

export default function Home() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  useEffect(() => {
    const handleOpenDemo = () => setIsDemoOpen(true);
    window.addEventListener("open-demo-modal", handleOpenDemo);
    return () => window.removeEventListener("open-demo-modal", handleOpenDemo);
  }, []);

  return (
    <main style={{ position: "relative", zIndex: 2 }}>
      {/* Visual Centerpiece Layer */}
      <OrbCenterpiece />

      {/* Sections scroll over/under the centerpiece */}
      <Hero />
      <Features />
      <PlatformImpact />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
      <ScrollToTop />

      {/* Lightweight accessible demo modal */}
      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </main>
  );
}
