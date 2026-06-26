"use client";

import { useState, useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon";

type ContactTab = "demo" | "sales";

export default function Contact() {
  const [tab, setTab] = useState<ContactTab>("demo");
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [useCase, setUseCase] = useState("");
  const [budget, setBudget] = useState("under_10k");
  const [message, setMessage] = useState("");

  const sectionRef = useRef<HTMLElement>(null);

  // Scroll reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Listen to custom window events so external buttons can swap tabs
  useEffect(() => {
    const handleSetTab = (e: Event) => {
      const customEvent = e as CustomEvent<ContactTab>;
      if (customEvent.detail === "demo" || customEvent.detail === "sales") {
        setTab(customEvent.detail);
      }
    };
    window.addEventListener("set-contact-tab", handleSetTab);
    return () => window.removeEventListener("set-contact-tab", handleSetTab);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    // Clear fields
    setName("");
    setEmail("");
    setCompany("");
    setUseCase("");
    setMessage("");
  };

  return (
    <>
      <style>{CSS}</style>
      <section
        id="contact"
        ref={sectionRef}
        className="ct-section reveal"
        aria-labelledby="contact-heading"
      >
        <div className="ct-container">
          {/* Section Header */}
          <div className="section-header">
            <div className="section-eyebrow">
              <Icon name="link-solid" size={13} aria-hidden="true" />
              CONNECT WITH US
            </div>
            <h2 id="contact-heading" className="section-title">
              Let&rsquo;s build the{" "}
              <span className="section-title-accent">future of data</span>
            </h2>
            <p className="section-subtitle">
              Have questions or ready to deploy? We&rsquo;re here to help you automate at scale.
            </p>
          </div>

          {/* Contact Layout Card */}
          <div className="ct-card glass-card">
            {/* Left Column: Context / Trust */}
            <div className="ct-info">
              <h3 className="ct-info-title">Why choose Helios?</h3>
              <ul className="ct-benefits" role="list">
                <li>
                  <div className="ct-benefit-icon">
                    <Icon name="arrow-path" size={14} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>99.99% Availability Guarantee</strong>
                    <p>Enterprise grade pipelines with built-in self-healing and zero downtime drift.</p>
                  </div>
                </li>
                <li>
                  <div className="ct-benefit-icon">
                    <Icon name="cube-16-solid" size={14} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>Intelligent Core Engine</strong>
                    <p>Automated schema parsing, lineage mapping, and cluster optimizations.</p>
                  </div>
                </li>
                <li>
                  <div className="ct-benefit-icon">
                    <Icon name="link" size={14} aria-hidden="true" />
                  </div>
                  <div>
                    <strong>SOC 2 Type II Audited</strong>
                    <p>Annual security verification, HIPAA compliant, and end-to-end data encryption.</p>
                  </div>
                </li>
              </ul>

              <div className="ct-direct">
                <p>Prefer direct correspondence?</p>
                <a href="mailto:sales@heliosai.com" className="ct-direct-link">
                  sales@heliosai.com
                  <Icon name="chevron-right" size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Form Panel */}
            <div className="ct-form-panel">
              {/* Tab Selector */}
              <div className="ct-tabs" role="tablist" aria-label="Contact options">
                <button
                  role="tab"
                  id="tab-demo"
                  aria-selected={tab === "demo"}
                  aria-controls="panel-contact-form"
                  className={`ct-tab-btn ${tab === "demo" ? "active" : ""}`}
                  onClick={() => { setTab("demo"); setSent(false); }}
                >
                  Book a Demo
                </button>
                <button
                  role="tab"
                  id="tab-sales"
                  aria-selected={tab === "sales"}
                  aria-controls="panel-contact-form"
                  className={`ct-tab-btn ${tab === "sales" ? "active" : ""}`}
                  onClick={() => { setTab("sales"); setSent(false); }}
                >
                  Contact Sales
                </button>
                {/* Slidable background tab indicator */}
                <div
                  className="ct-tab-indicator"
                  style={{
                    transform: tab === "sales" ? "translateX(100%)" : "translateX(0%)",
                  }}
                  aria-hidden="true"
                />
              </div>

              {/* Form Panel */}
              <div
                id="panel-contact-form"
                role="tabpanel"
                aria-labelledby={tab === "demo" ? "tab-demo" : "tab-sales"}
                className="ct-form-wrap"
              >
                {sent ? (
                  <div className="ct-success-state" role="status">
                    <div className="ct-success-circle">
                      <Icon name="arrow-trending-up" size={24} aria-hidden="true" />
                    </div>
                    <h4 className="ct-success-title">Message Received Successfully!</h4>
                    <p className="ct-success-text">
                      Thank you for reaching out. A member of our technical team will contact you at your corporate address in under 4 hours.
                    </p>
                    <button className="ct-success-btn" onClick={() => setSent(false)}>
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="ct-form">
                    <div className="ct-field-group">
                      {/* Name */}
                      <div className="ct-field">
                        <label htmlFor="ct-name" className="ct-label">Full Name</label>
                        <input
                          id="ct-name"
                          type="text"
                          required
                          placeholder="Sarah Chen"
                          className="ct-input"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>

                      {/* Corporate Email */}
                      <div className="ct-field">
                        <label htmlFor="ct-email" className="ct-label">Corporate Email</label>
                        <input
                          id="ct-email"
                          type="email"
                          required
                          placeholder="sarah@company.com"
                          className="ct-input"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="ct-field-group">
                      {/* Company Name */}
                      <div className="ct-field">
                        <label htmlFor="ct-company" className="ct-label">Company</label>
                        <input
                          id="ct-company"
                          type="text"
                          required
                          placeholder="Stripe"
                          className="ct-input"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                        />
                      </div>

                      {/* Tab Specific: Use Case or Budget */}
                      {tab === "demo" ? (
                        <div className="ct-field">
                          <label htmlFor="ct-usecase" className="ct-label">Primary Use Case</label>
                          <select
                            id="ct-usecase"
                            className="ct-select"
                            value={useCase}
                            onChange={(e) => setUseCase(e.target.value)}
                          >
                            <option value="">Select an option</option>
                            <option value="pipelines">Data Pipeline Automation</option>
                            <option value="migration">Cloud Warehouse Migration</option>
                            <option value="lineage">Data Quality &amp; Lineage</option>
                            <option value="other">Custom Orchestration</option>
                          </select>
                        </div>
                      ) : (
                        <div className="ct-field">
                          <label htmlFor="ct-budget" className="ct-label">Monthly Platform Budget</label>
                          <select
                            id="ct-budget"
                            className="ct-select"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                          >
                            <option value="under_10k">Under $10,000 /mo</option>
                            <option value="10k_50k">$10,000 - $50,000 /mo</option>
                            <option value="over_50k">$50,000+ /mo</option>
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Message */}
                    <div className="ct-field">
                      <label htmlFor="ct-message" className="ct-label">
                        {tab === "demo" ? "What would you like to see in the demo?" : "Project Specifications / Timeline"}
                      </label>
                      <textarea
                        id="ct-message"
                        rows={4}
                        placeholder={tab === "demo" ? "I want to see the Snowflake self-healing retry triggers..." : "We want to migrate 400 Airflow pipelines by Q3..."}
                        className="ct-textarea"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="ct-submit-btn">
                      {tab === "demo" ? "Schedule Platform Demo" : "Connect with Sales Team"}
                      <Icon name="arrow-trending-up" size={16} aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const CSS = `
.ct-section {
  padding: clamp(5rem, 10vw, 8rem) 0;
  background: transparent;
  position: relative;
}

.ct-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(1.25rem, 5vw, 3rem);
}

.ct-card {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(217, 232, 226, 0.08);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3);
}

@media (max-width: 900px) {
  .ct-card {
    grid-template-columns: 1fr;
  }
}

/* Left Column: Direct Info */
.ct-info {
  background: rgba(17, 76, 90, 0.2);
  border-right: 1px solid rgba(217, 232, 226, 0.06);
  padding: clamp(2rem, 4vw, 3.5rem);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
}
@media (max-width: 900px) {
  .ct-info {
    border-right: none;
    border-bottom: 1px solid rgba(217, 232, 226, 0.06);
  }
}

.ct-info-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.35rem;
  color: var(--arctic-powder);
  margin: 0;
}

.ct-benefits {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}
.ct-benefits li {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}
.ct-benefit-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(17, 76, 90, 0.6);
  border: 1px solid rgba(217, 232, 226, 0.1);
  color: var(--forsythia);
  flex-shrink: 0;
}
.ct-benefits strong {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--arctic-powder);
  display: block;
  margin-bottom: 0.2rem;
}
.ct-benefits p {
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--mystic-mint);
  opacity: 0.65;
  margin: 0;
}

.ct-direct {
  font-size: 0.85rem;
  color: var(--mystic-mint);
  opacity: 0.65;
}
.ct-direct-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--forsythia);
  font-weight: 700;
  text-decoration: none;
  margin-top: 0.25rem;
  transition: gap 180ms ease;
}
.ct-direct-link:hover {
  gap: 0.55rem;
}

/* Right Column: Form */
.ct-form-panel {
  padding: clamp(2rem, 4vw, 3.5rem);
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.ct-tabs {
  position: relative;
  display: flex;
  background: rgba(17, 76, 90, 0.35);
  border: 1px solid rgba(217, 232, 226, 0.08);
  border-radius: 10px;
  padding: 4px;
}
.ct-tab-btn {
  position: relative;
  z-index: 1;
  flex: 1;
  border: none;
  background: transparent;
  padding: 0.6rem;
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--mystic-mint);
  cursor: pointer;
  transition: color 250ms ease;
  text-align: center;
}
.ct-tab-btn.active {
  color: var(--oceanic-noir);
}
.ct-tab-btn:focus-visible {
  outline: 2px solid rgba(255, 200, 1, 0.6);
  outline-offset: 2px;
  border-radius: 6px;
}

.ct-tab-indicator {
  position: absolute;
  top: 4px; left: 4px;
  width: calc(50% - 4px);
  height: calc(100% - 8px);
  background: var(--forsythia);
  border-radius: 7px;
  transition: transform 280ms cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}

.ct-form-wrap {
  min-height: 360px;
  display: flex;
  flex-direction: column;
}

.ct-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.ct-field-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}
@media (max-width: 640px) {
  .ct-field-group {
    grid-template-columns: 1fr;
  }
}

.ct-field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}
.ct-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--mystic-mint);
  opacity: 0.5;
}

.ct-input,
.ct-select,
.ct-textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  background: rgba(17, 76, 90, 0.25);
  border: 1px solid rgba(217, 232, 226, 0.08);
  border-radius: 8px;
  color: var(--arctic-powder);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  outline: none;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}
.ct-input::placeholder,
.ct-textarea::placeholder {
  color: var(--mystic-mint);
  opacity: 0.35;
}
.ct-input:hover,
.ct-select:hover,
.ct-textarea:hover {
  border-color: rgba(217, 232, 226, 0.2);
}
.ct-input:focus,
.ct-select:focus,
.ct-textarea:focus {
  border-color: rgba(255, 200, 1, 0.45);
  box-shadow: 0 0 0 1px rgba(255, 200, 1, 0.15);
}

.ct-select {
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23d9e8e2' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1rem;
  padding-right: 2.5rem;
}
.ct-select option {
  background: var(--nocturnal-expedition);
  color: var(--arctic-powder);
}

.ct-textarea {
  resize: vertical;
}

.ct-submit-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: 8px;
  border: none;
  background: var(--forsythia);
  color: var(--oceanic-noir);
  font-family: var(--font-sans);
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(255, 200, 1, 0.25);
  transition: transform 180ms ease, box-shadow 180ms ease, background 180ms ease;
  margin-top: 0.5rem;
}
.ct-submit-btn:hover {
  background: var(--deep-saffron);
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(255, 200, 1, 0.4);
}
.ct-submit-btn:active {
  transform: translateY(0);
}
.ct-submit-btn:focus-visible {
  outline: 2px solid rgba(255, 200, 1, 0.6);
  outline-offset: 3px;
}

/* Success State */
.ct-success-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 1.25rem;
  padding: 2rem 0;
  animation: fadeIn 350ms ease-out both;
}
.ct-success-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(8, 213, 74, 0.1);
  border: 1px solid rgba(8, 213, 74, 0.25);
  color: #08d54a;
}
.ct-success-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.25rem;
  color: var(--arctic-powder);
  margin: 0;
}
.ct-success-text {
  font-size: 0.88rem;
  line-height: 1.65;
  color: var(--mystic-mint);
  opacity: 0.75;
  max-width: 36ch;
  margin: 0;
}
.ct-success-btn {
  background: transparent;
  border: 1px solid rgba(241, 246, 244, 0.18);
  padding: 0.6rem 1.5rem;
  border-radius: 6px;
  color: var(--arctic-powder);
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 180ms ease;
}
.ct-success-btn:hover {
  background: rgba(241, 246, 244, 0.05);
  border-color: var(--forsythia);
}
.ct-success-btn:focus-visible {
  outline: 2px solid rgba(255, 200, 1, 0.6);
}
`;
