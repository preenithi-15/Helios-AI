import Icon from "@/components/ui/Icon";

const COMPANIES = ["Stripe","Vercel","Linear","Notion","Figma","Shopify","Atlassian","Snowflake"];
const ITEMS = [...COMPANIES, ...COMPANIES];

export default function TrustedBy() {
  return (
    <>
      <style>{CSS}</style>
      <section id="trusted-by" aria-label="Trusted by leading companies" className="tb-section">
        <p className="tb-label">
          <Icon name="link" size={13} aria-hidden="true" />
          Trusted by teams at world-class companies
        </p>
        <div className="tb-wrap">
          <div className="tb-fade tb-fade--l" aria-hidden="true" />
          <div className="tb-fade tb-fade--r" aria-hidden="true" />
          <div className="tb-track" aria-hidden="true">
            <div className="tb-inner">
              {ITEMS.map((name, i) => (
                <div key={i} className="tb-item">
                  <span className="tb-dot" />
                  <span className="tb-name">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const CSS = `
.tb-section{padding:4rem 0 3.5rem;background:linear-gradient(180deg,var(--oceanic-noir) 0%,rgba(17,76,90,.12) 50%,var(--oceanic-noir) 100%);overflow:hidden}
.tb-label{display:flex;align-items:center;justify-content:center;gap:.4rem;font-family:var(--font-display);font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--mystic-mint);opacity:.5;margin-bottom:2.25rem}
.tb-wrap{position:relative;overflow:hidden}
.tb-fade{position:absolute;top:0;bottom:0;width:120px;z-index:2;pointer-events:none}
.tb-fade--l{left:0;background:linear-gradient(90deg,var(--oceanic-noir),transparent)}
.tb-fade--r{right:0;background:linear-gradient(-90deg,var(--oceanic-noir),transparent)}
.tb-track{overflow:hidden}
.tb-inner{display:flex;align-items:center;width:max-content;animation:marquee 30s linear infinite}
.tb-inner:hover{animation-play-state:paused}
.tb-item{display:inline-flex;align-items:center;gap:.85rem;padding:0 2.5rem;white-space:nowrap}
.tb-dot{width:4px;height:4px;border-radius:50%;background:var(--forsythia);opacity:.45;flex-shrink:0}
.tb-name{font-family:var(--font-display);font-weight:500;font-size:clamp(.95rem,2vw,1.15rem);color:var(--mystic-mint);opacity:.4;letter-spacing:.02em;transition:opacity 180ms ease}
.tb-inner:hover .tb-name{opacity:.7}
`;
