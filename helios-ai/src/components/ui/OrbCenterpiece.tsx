"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import Icon from "@/components/ui/Icon";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

type ActiveSection = "hero" | "features" | "impact" | "pricing" | "faq" | "contact" | "footer";

export default function OrbCenterpiece() {
  const [activeSection, setActiveSection] = useState<ActiveSection>("hero");
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ── Section Intersection Observer ─────────────────────
    const sections = ["hero", "features", "platform-impact", "pricing", "faq", "contact", "footer"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            let sectionName: ActiveSection = "hero";
            if (id === "platform-impact") sectionName = "impact";
            else if (id === "hero" || id === "features" || id === "pricing" || id === "faq" || id === "contact" || id === "footer") {
              sectionName = id as ActiveSection;
            }
            setActiveSection(sectionName);
          }
        },
        {
          // Trigger when the section occupies the middle 40% of the viewport
          rootMargin: "-30% 0px -30% 0px",
          threshold: 0,
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    // ── Scroll Listener for subtle centerpiece rotation ──
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.disconnect();
      });
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Calculate subtle scroll-based rotation for the CSS elements (orbit/rings)
  const rotationDegrees = scrollY * 0.05;

  return (
    <>
      <style>{CSS}</style>
      <div
        ref={containerRef}
        className="global-orb-container"
        data-active-section={activeSection}
        aria-hidden="true"
      >
        {/* Background core glow halo */}
        <div className="orb-halo" />

        {/* Dynamic 3D Canvas Core */}
        <div className="orb-canvas-wrap">
          <HeroCanvas />
        </div>

        {/* ── Features Stage: Orbiting Tech Icons ── */}
        <div className="orb-orbit-stage">
          <div
            className="orb-orbit-ring-3d"
            style={{ transform: `rotateX(68deg) rotateY(12deg) rotateZ(${rotationDegrees}deg)` }}
          >
            <div className="orbit-item item-1">
              <Icon name="cog-8-tooth" size={18} />
            </div>
            <div className="orbit-item item-2">
              <Icon name="link-solid" size={18} />
            </div>
            <div className="orbit-item item-3">
              <Icon name="chart-pie" size={18} />
            </div>
            <div className="orbit-item item-4">
              <Icon name="cube-16-solid" size={18} />
            </div>
          </div>
        </div>

        {/* ── Intelligent Sun: Layered Atmospheric Glow & Soft Bloom ── */}
        <div className="orb-sun-bloom">
          <div className="sun-layer sun-layer--1" />
          <div className="sun-layer sun-layer--2" />
          <div className="sun-layer sun-layer--3" />
        </div>
      </div>
    </>
  );
}

/* ─── Global Centerpiece CSS ────────────────────────────────────────── */
const CSS = `
.global-orb-container {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: min(95vw, 650px);
  height: min(95vw, 650px);
  z-index: 1; /* Sit behind main text, but in front of body background */
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 1.2s cubic-bezier(0.2, 0.8, 0.2, 1), 
              transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: transform, opacity;
}

/* ── Core Canvas Wrap ── */
.orb-canvas-wrap {
  position: absolute;
  inset: 10%;
  width: 80%;
  height: 80%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 1s ease;
}

/* ── Ambient Halo Glow ── */
.orb-halo {
  position: absolute;
  width: 50%;
  height: 50%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 200, 1, 0.16) 0%, rgba(255, 153, 50, 0.04) 50%, transparent 70%);
  filter: blur(24px);
  transition: opacity 1s ease, transform 1s ease;
}

/* ── Stage States (Dynamic Scale/Opacity/Evolutions) ── */

/* 1. Hero: Centerstage, full focus, calm */
[data-active-section="hero"] {
  opacity: 1;
  transform: translate(-50%, -50%) scale(1);
}
[data-active-section="hero"] .orb-orbit-stage { opacity: 0; transform: scale(0.7); }
[data-active-section="hero"] .orb-sun-bloom { opacity: 0.35; transform: scale(0.9); }

/* 2. Features: Slightly scaled down, dim core, active orbiting icons */
[data-active-section="features"] {
  opacity: 0.85;
  transform: translate(-50%, -50%) scale(0.9);
}
[data-active-section="features"] .orb-halo {
  background: radial-gradient(circle, rgba(217, 232, 226, 0.12) 0%, transparent 70%);
}
[data-active-section="features"] .orb-orbit-stage {
  opacity: 1;
  transform: scale(1);
}
[data-active-section="features"] .orb-sun-bloom { opacity: 0.2; transform: scale(0.85); }

/* 3. Platform Impact: Distant backdrop element to maintain high readability */
[data-active-section="impact"] {
  opacity: 0.45;
  transform: translate(-50%, -50%) scale(0.75);
}
[data-active-section="impact"] .orb-orbit-stage { opacity: 0.15; transform: scale(1.1); }
[data-active-section="impact"] .orb-sun-bloom { opacity: 0.1; transform: scale(0.75); }

/* 4. Pricing: Strongly faded, scaled down, softest glow for 100% card readability */
[data-active-section="pricing"] {
  opacity: 0.26; /* extremely soft and unobtrusive */
  transform: translate(-50%, -50%) scale(0.68); /* scaled down considerably */
}
[data-active-section="pricing"] .orb-halo {
  background: radial-gradient(circle, rgba(255, 153, 50, 0.08) 0%, transparent 75%);
}
[data-active-section="pricing"] .orb-orbit-stage { opacity: 0; transform: scale(0.6); }
[data-active-section="pricing"] .orb-sun-bloom {
  opacity: 0.15;
  transform: scale(0.7);
}

/* 5. FAQ: Highly faded back as a soft ambient backdrop */
[data-active-section="faq"] {
  opacity: 0.25;
  transform: translate(-50%, -50%) scale(0.8);
}
[data-active-section="faq"] .orb-orbit-stage { opacity: 0; }
[data-active-section="faq"] .orb-sun-bloom { opacity: 0.1; transform: scale(0.8); }

/* 6. Contact: Warm organic sun glow returns slightly as a subtle backing element */
[data-active-section="contact"] {
  opacity: 0.45;
  transform: translate(-50%, -50%) scale(0.8);
}
[data-active-section="contact"] .orb-orbit-stage { opacity: 0; }
[data-active-section="contact"] .orb-sun-bloom { opacity: 0.25; transform: scale(0.85); }

/* 7. Footer: Gracefully fades to black before the footer */
[data-active-section="footer"] {
  opacity: 0;
  transform: translate(-50%, -50%) scale(0.6);
}

/* ── Evolution Stage 1: Orbiting Tech Icons (CSS 3D Orbit) ── */
.orb-orbit-stage {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.8s cubic-bezier(0.2, 0.8, 0.2, 1),
              transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  pointer-events: none;
}
.orb-orbit-ring-3d {
  position: relative;
  width: 62%;
  height: 62%;
  border: 1px dashed rgba(217, 232, 226, 0.15);
  border-radius: 50%;
  transform-style: preserve-3d;
  transition: transform 0.1s linear;
}

/* Orbiting items: 3D placements around the ring */
.orbit-item {
  position: absolute;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(17, 76, 90, 0.85);
  border: 1px solid rgba(255, 200, 1, 0.35);
  color: var(--forsythia);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 15px rgba(255, 200, 1, 0.2);
  /* Reverse the 3D tilt of parent so icons stay upright facing the viewer */
  transform-style: preserve-3d;
}

/* Distribute items 90 degrees apart and animate them in orbit */
.item-1 { top: -19px; left: calc(50% - 19px); animation: orbit1 16s linear infinite; }
.item-2 { right: -19px; top: calc(50% - 19px); animation: orbit2 16s linear infinite; }
.item-3 { bottom: -19px; left: calc(50% - 19px); animation: orbit3 16s linear infinite; }
.item-4 { left: -19px; top: calc(50% - 19px); animation: orbit4 16s linear infinite; }

@keyframes orbit1 {
  0% { transform: rotateZ(0deg) rotateX(-68deg) rotateY(-12deg); }
  100% { transform: rotateZ(-360deg) rotateX(-68deg) rotateY(-12deg); }
}
@keyframes orbit2 {
  0% { transform: rotateZ(0deg) rotateX(-68deg) rotateY(-12deg); }
  100% { transform: rotateZ(-360deg) rotateX(-68deg) rotateY(-12deg); }
}
@keyframes orbit3 {
  0% { transform: rotateZ(0deg) rotateX(-68deg) rotateY(-12deg); }
  100% { transform: rotateZ(-360deg) rotateX(-68deg) rotateY(-12deg); }
}
@keyframes orbit4 {
  0% { transform: rotateZ(0deg) rotateX(-68deg) rotateY(-12deg); }
  100% { transform: rotateZ(-360deg) rotateX(-68deg) rotateY(-12deg); }
}

/* ── Evolution Stage 2: Intelligent Sun Glow & Bloom ── */
.orb-sun-bloom {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  mix-blend-mode: screen;
  transition: opacity 1s cubic-bezier(0.2, 0.8, 0.2, 1),
              transform 1s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.sun-layer {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, var(--forsythia) 0%, var(--deep-saffron) 40%, transparent 70%);
  opacity: 0.28;
  will-change: transform, opacity;
}
.sun-layer--1 {
  width: 85%;
  height: 85%;
  animation: sunPulse 6s ease-in-out infinite alternate;
}
.sun-layer--2 {
  width: 112%;
  height: 112%;
  opacity: 0.13;
  animation: sunPulse 9s ease-in-out infinite alternate-reverse;
}
.sun-layer--3 {
  width: 60%;
  height: 60%;
  opacity: 0.45;
  background: radial-gradient(circle, var(--arctic-powder) 0%, var(--forsythia) 50%, transparent 80%);
  animation: sunPulse 4s ease-in-out infinite alternate;
}

@keyframes sunPulse {
  0% { transform: scale(0.95); opacity: var(--pulse-min-op, inherit); }
  100% { transform: scale(1.06); opacity: var(--pulse-max-op, inherit); }
}

/* ── Mobile Layout Adjustments ── */
@media (max-width: 768px) {
  .global-orb-container {
    width: min(90vw, 420px);
    height: min(90vw, 420px);
  }
  .orb-orbit-ring-3d {
    width: 70%;
    height: 70%;
  }
  .orbit-item {
    width: 32px;
    height: 32px;
  }
  [data-active-section="features"] {
    opacity: 0.3; /* Faded lower on mobile features to protect accordion text overlay */
  }
  [data-active-section="pricing"] {
    opacity: 0.18; /* Even softer on mobile pricing */
  }
}
`;
