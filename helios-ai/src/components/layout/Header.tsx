"use client";

import { useState, useEffect } from "react";
import Icon from "@/components/ui/Icon";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  };

  const handleDemoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent("set-contact-tab", { detail: "demo" }));
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <header className={`hd-header ${scrolled ? "hd-header--scrolled" : ""}`}>
        <div className="hd-container">
          {/* Logo */}
          <a
            href="#hero"
            className="hd-logo"
            onClick={(e) => handleNavClick(e, "hero")}
            aria-label="Helios AI - Go to home page"
          >
            <div className="hd-logo-icon">
              <Icon name="cube-16-solid" size={16} aria-hidden="true" />
            </div>
            <span className="hd-logo-text">Helios AI</span>
          </a>

          {/* Navigation Links */}
          <nav className="hd-nav" aria-label="Main navigation">
            <ul className="hd-nav-list" role="list">
              <li>
                <a
                  href="#features"
                  className="hd-nav-link"
                  onClick={(e) => handleNavClick(e, "features")}
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#platform-impact"
                  className="hd-nav-link"
                  onClick={(e) => handleNavClick(e, "platform-impact")}
                >
                  Metrics
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hd-nav-link"
                  onClick={(e) => handleNavClick(e, "pricing")}
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="hd-nav-link"
                  onClick={(e) => handleNavClick(e, "faq")}
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hd-nav-link"
                  onClick={(e) => handleNavClick(e, "contact")}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Action Button */}
          <div className="hd-actions">
            <button
              onClick={handleDemoClick}
              className="hd-btn"
              aria-label="Book a platform demo"
            >
              Book a Demo
              <Icon name="chevron-right" size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

const CSS = `
.hd-header {
  position: fixed;
  top: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - clamp(2.5rem, 5vw, 6rem));
  max-width: 1200px;
  z-index: 1000;
  border-radius: 14px;
  border: 1px solid rgba(217, 232, 226, 0.08);
  background: rgba(17, 76, 90, 0.25);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 300ms cubic-bezier(0.2, 0.8, 0.2, 1);
  will-change: top, background-color, border-color, box-shadow;
}

.hd-header--scrolled {
  top: 0.75rem;
  background: rgba(23, 43, 54, 0.85);
  border-color: rgba(255, 200, 1, 0.15);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 200, 1, 0.03);
}

.hd-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 1.25rem;
}

/* Logo */
.hd-logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: var(--arctic-powder);
  outline: none;
}
.hd-logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(17, 76, 90, 0.6);
  border: 1px solid rgba(217, 232, 226, 0.12);
  color: var(--forsythia);
  transition: transform 180ms ease;
}
.hd-logo:hover .hd-logo-icon {
  transform: rotate(-6deg) scale(1.08);
}
.hd-logo-text {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: -0.01em;
}

/* Navigation Links */
.hd-nav {
  display: flex;
  align-items: center;
}
.hd-nav-list {
  list-style: none;
  display: flex;
  align-items: center;
  gap: clamp(1rem, 2vw, 1.75rem);
}
.hd-nav-link {
  font-family: var(--font-sans);
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--mystic-mint);
  opacity: 0.72;
  text-decoration: none;
  outline: none;
  padding: 0.35rem 0.6rem;
  border-radius: 6px;
  transition: all 180ms ease;
}
.hd-nav-link:hover {
  opacity: 1;
  color: var(--arctic-powder);
  background: rgba(217, 232, 226, 0.05);
}
.hd-nav-link:focus-visible {
  outline: 2px solid rgba(255, 200, 1, 0.6);
  opacity: 1;
}

/* Action Button */
.hd-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 1rem;
  border-radius: 8px;
  border: 1px solid rgba(255, 200, 1, 0.3);
  background: rgba(255, 200, 1, 0.06);
  color: var(--forsythia);
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 0.82rem;
  cursor: pointer;
  transition: all 180ms ease;
}
.hd-btn:hover {
  background: var(--forsythia);
  color: var(--oceanic-noir);
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(255, 200, 1, 0.25);
}
.hd-btn:active {
  transform: translateY(0);
}
.hd-btn:focus-visible {
  outline: 2px solid rgba(255, 200, 1, 0.6);
  outline-offset: 2px;
}

/* Mobile responsive */
@media (max-width: 768px) {
  .hd-nav {
    display: none; /* Hide standard nav on mobile */
  }
  .hd-header {
    width: calc(100% - 2rem);
  }
}
`;
