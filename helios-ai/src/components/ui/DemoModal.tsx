"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Focus trap & Escape key listener
  useEffect(() => {
    if (!isOpen) return;

    // Lock body scroll
    document.body.style.overflow = "hidden";

    // Focus close button on open
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "Tab") {
        const modal = modalRef.current;
        if (!modal) return;
        const focusable = modal.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex="0"]'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <style>{CSS}</style>
      <div
        className="dm-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dm-title"
        onClick={onClose}
      >
        <div
          ref={modalRef}
          className="dm-content glass-card"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="dm-header">
            <h2 id="dm-title" className="dm-title">
              <Icon name="cube-16-solid" size={18} aria-hidden="true" style={{ color: "var(--forsythia)" }} />
              Helios AI Platform Demo
            </h2>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="dm-close-btn"
              aria-label="Close demo modal"
            >
              <Icon name="chevron-right" size={20} style={{ transform: "rotate(90deg)" }} aria-hidden="true" />
            </button>
          </div>

          {/* Video / Player Mockup */}
          <div className="dm-player-container">
            {/* Ambient player glow */}
            <div className="dm-player-glow" aria-hidden="true" />
            
            <div className="dm-player-inner">
              {/* Top bar */}
              <div className="dm-player-bar">
                <div className="dm-player-dots">
                  <span className="dm-pdot" />
                  <span className="dm-pdot" />
                  <span className="dm-pdot" />
                </div>
                <div className="dm-player-url">
                  <Icon name="link" size={10} aria-hidden="true" />
                  helios-ai.platform/workflows/sales-pipeline-audit
                </div>
              </div>

              {/* Platform GUI Mockup doing a looping CSS animation */}
              <div className="dm-gui">
                <div className="dm-gui-sidebar">
                  <div className="dm-gui-logo" />
                  <div className="dm-gui-nav-item active" />
                  <div className="dm-gui-nav-item" />
                  <div className="dm-gui-nav-item" />
                </div>
                
                <div className="dm-gui-body">
                  <div className="dm-gui-header">
                    <div className="dm-gui-title-bar" />
                    <div className="dm-gui-status-badge">Running</div>
                  </div>

                  {/* Flow chart animation */}
                  <div className="dm-gui-flow">
                    <div className="dm-flow-node node--source">
                      <Icon name="link-solid" size={14} aria-hidden="true" />
                      <span>PostgreSQL Source</span>
                    </div>
                    
                    <div className="dm-flow-line">
                      <div className="dm-flow-pulse" />
                    </div>

                    <div className="dm-flow-node node--ai">
                      <Icon name="cube-16-solid" size={16} aria-hidden="true" />
                      <span>Helios Core Engine</span>
                    </div>

                    <div className="dm-flow-line">
                      <div className="dm-flow-pulse pulse--delay" />
                    </div>

                    <div className="dm-flow-node node--target">
                      <Icon name="chart-pie" size={14} aria-hidden="true" />
                      <span>Snowflake Target</span>
                    </div>
                  </div>

                  {/* Metrics sub-panel */}
                  <div className="dm-gui-stats">
                    <div className="dm-gui-stat-card">
                      <span className="stat-label">Events Processed</span>
                      <span className="stat-val val--events">14,285 /s</span>
                    </div>
                    <div className="dm-gui-stat-card">
                      <span className="stat-label">Latency</span>
                      <span className="stat-val val--latency">42ms</span>
                    </div>
                    <div className="dm-gui-stat-card">
                      <span className="stat-label">Accuracy</span>
                      <span className="stat-val">99.998%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Controller overlay */}
              <div className="dm-controls">
                <button className="dm-play-btn" aria-label="Pause demo">
                  {/* Pause icon representation */}
                  <div className="dm-pause-bars">
                    <span />
                    <span />
                  </div>
                </button>
                <div className="dm-progress-track">
                  <div className="dm-progress-fill" />
                </div>
                <span className="dm-time">0:42 / 1:30</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const CSS = `
.dm-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(10, 20, 26, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  animation: fadeIn 300ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.dm-content {
  width: 100%;
  max-width: 800px;
  border-radius: 20px;
  border: 1px solid rgba(255, 200, 1, 0.2);
  background: rgba(17, 76, 90, 0.4);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5), 0 0 40px rgba(255, 200, 1, 0.05);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: scaleIn 350ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

.dm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.75rem;
  border-bottom: 1px solid rgba(217, 232, 226, 0.08);
}
.dm-title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--arctic-powder);
  display: flex;
  align-items: center;
  gap: 0.6rem;
}
.dm-close-btn {
  background: rgba(217, 232, 226, 0.06);
  border: 1px solid rgba(217, 232, 226, 0.1);
  border-radius: 50%;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--mystic-mint);
  cursor: pointer;
  transition: all 180ms ease;
}
.dm-close-btn:hover {
  background: rgba(255, 200, 1, 0.1);
  border-color: rgba(255, 200, 1, 0.3);
  color: var(--forsythia);
}
.dm-close-btn:focus-visible {
  outline: 2px solid rgba(255, 200, 1, 0.6);
  outline-offset: 2px;
}

.dm-player-container {
  padding: 1.75rem;
  position: relative;
}
.dm-player-glow {
  position: absolute;
  inset: 15%;
  background: radial-gradient(circle, rgba(255, 200, 1, 0.05) 0%, transparent 70%);
  filter: blur(32px);
  pointer-events: none;
}

.dm-player-inner {
  position: relative;
  border-radius: 12px;
  border: 1px solid rgba(217, 232, 226, 0.1);
  background: rgba(23, 43, 54, 0.95);
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
}

.dm-player-bar {
  display: flex;
  align-items: center;
  padding: 0.6rem 1rem;
  background: rgba(17, 76, 90, 0.3);
  border-bottom: 1px solid rgba(217, 232, 226, 0.05);
}
.dm-player-dots {
  display: flex;
  gap: 0.35rem;
}
.dm-pdot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(217, 232, 226, 0.2);
}
.dm-player-url {
  margin-left: 2rem;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--mystic-mint);
  opacity: 0.45;
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

/* GUI Mockup */
.dm-gui {
  height: 280px;
  display: flex;
}
.dm-gui-sidebar {
  width: 50px;
  border-right: 1px solid rgba(217, 232, 226, 0.05);
  background: rgba(17, 76, 90, 0.1);
  padding: 0.75rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}
.dm-gui-logo {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  background: var(--forsythia);
  margin-bottom: 0.5rem;
}
.dm-gui-nav-item {
  width: 16px;
  height: 16px;
  border-radius: 3px;
  background: rgba(217, 232, 226, 0.1);
}
.dm-gui-nav-item.active {
  background: rgba(255, 200, 1, 0.2);
  border: 1px solid rgba(255, 200, 1, 0.3);
}

.dm-gui-body {
  flex: 1;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.dm-gui-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.dm-gui-title-bar {
  width: 120px;
  height: 8px;
  border-radius: 4px;
  background: rgba(217, 232, 226, 0.2);
}
.dm-gui-status-badge {
  font-size: 0.65rem;
  font-family: var(--font-display);
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
  background: rgba(8, 213, 74, 0.12);
  border: 1px solid rgba(8, 213, 74, 0.3);
  color: #08d54a;
}

/* Flow Chart Animation */
.dm-gui-flow {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 1.5rem 0;
}
.dm-flow-node {
  padding: 0.55rem 0.85rem;
  border-radius: 8px;
  border: 1px solid rgba(217, 232, 226, 0.1);
  background: rgba(17, 76, 90, 0.3);
  font-family: var(--font-display);
  font-size: 0.72rem;
  color: var(--arctic-powder);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.node--ai {
  border-color: rgba(255, 200, 1, 0.35);
  background: rgba(255, 200, 1, 0.05);
  color: var(--forsythia);
  box-shadow: 0 0 16px rgba(255, 200, 1, 0.1);
}
.dm-flow-line {
  flex: 1;
  max-width: 60px;
  height: 2px;
  background: rgba(217, 232, 226, 0.1);
  position: relative;
  overflow: hidden;
}
.dm-flow-pulse {
  position: absolute;
  top: 0; left: 0;
  width: 30%;
  height: 100%;
  background: linear-gradient(90deg, transparent, var(--forsythia), transparent);
  animation: flowPulse 2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
.pulse--delay {
  background: linear-gradient(90deg, transparent, var(--deep-saffron), transparent);
  animation-delay: 0.9s;
}

@keyframes flowPulse {
  0% { transform: translateX(-150%); }
  100% { transform: translateX(350%); }
}

.dm-gui-stats {
  display: flex;
  gap: 0.75rem;
}
.dm-gui-stat-card {
  flex: 1;
  padding: 0.6rem;
  border-radius: 6px;
  background: rgba(17, 76, 90, 0.2);
  border: 1px solid rgba(217, 232, 226, 0.05);
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}
.stat-label {
  font-size: 0.6rem;
  color: var(--mystic-mint);
  opacity: 0.4;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.stat-val {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--arctic-powder);
}
.val--events {
  animation: eventsCycle 1.5s linear infinite;
}
.val--latency {
  animation: latencyCycle 3s ease-in-out infinite;
}

@keyframes eventsCycle {
  0%, 100% { color: var(--arctic-powder); }
  50% { color: var(--forsythia); }
}
@keyframes latencyCycle {
  0%, 100% { text-shadow: none; }
  50% { text-shadow: 0 0 4px rgba(255, 153, 50, 0.5); }
}

/* Controls bar */
.dm-controls {
  display: flex;
  align-items: center;
  padding: 0.6rem 1rem;
  background: rgba(17, 76, 90, 0.25);
  border-top: 1px solid rgba(217, 232, 226, 0.05);
  gap: 1rem;
}
.dm-play-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--forsythia);
  display: flex;
  align-items: center;
  justify-content: center;
}
.dm-pause-bars {
  display: flex;
  gap: 3px;
}
.dm-pause-bars span {
  width: 3px;
  height: 12px;
  background: var(--forsythia);
  border-radius: 1px;
}
.dm-progress-track {
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: rgba(217, 232, 226, 0.15);
  overflow: hidden;
}
.dm-progress-fill {
  width: 46%;
  height: 100%;
  background: linear-gradient(90deg, var(--forsythia), var(--deep-saffron));
  border-radius: 2px;
  animation: progressPulse 90s linear infinite;
}
.dm-time {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--mystic-mint);
  opacity: 0.6;
}

@keyframes progressPulse {
  0% { width: 0%; }
  100% { width: 100%; }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes scaleIn {
  from { transform: scale(0.95); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
`;
