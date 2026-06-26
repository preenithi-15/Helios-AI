"use client";
import { useState, useEffect, useCallback } from "react";
import Icon from "@/components/ui/Icon";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <style>{`
        .stt-btn{
          position:fixed;bottom:2rem;right:2rem;z-index:50;
          display:flex;align-items:center;justify-content:center;
          width:44px;height:44px;border-radius:50%;border:none;
          background:var(--forsythia);color:var(--oceanic-noir);
          cursor:pointer;box-shadow:0 4px 20px rgba(255,200,1,.35);
          transition:opacity 250ms ease,transform 250ms ease,box-shadow 180ms ease;
          opacity:0;pointer-events:none;
        }
        .stt-btn--visible{opacity:1;pointer-events:auto}
        .stt-btn:hover{transform:scale(1.1) translateY(-2px);box-shadow:0 8px 32px rgba(255,200,1,.5)}
        .stt-btn:active{transform:scale(0.96)}
        @media(max-width:640px){.stt-btn{bottom:1.25rem;right:1.25rem;width:40px;height:40px}}
      `}</style>
      <button
        className={`stt-btn${visible ? " stt-btn--visible" : ""}`}
        onClick={scrollTop}
        aria-label="Scroll to top"
        tabIndex={visible ? 0 : -1}
      >
        <Icon name="chevron-up-solid" size={18} aria-hidden="true" />
      </button>
    </>
  );
}
