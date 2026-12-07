import { EXPERIENCE } from "../data/portfolio";

export default function Experience() {
  return (
    <section id="experience" style={{ padding: "120px max(48px, calc((100vw - 1152px)/2))", position: "relative", zIndex: 1 }}>
      <div style={{ marginBottom: "64px" }}>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(16,185,129,0.7)", marginBottom: "20px" }}>
          004 / EXPERIENCE
        </p>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, lineHeight: 1.1, letterSpacing: "-0.02em", color: "#eeeef8" }}>
          The path
          <br />
          <span style={{ fontStyle: "italic", fontWeight: 100 }}>so far</span>
        </h2>
      </div>

      <div style={{ position: "relative", maxWidth: "860px" }}>
        {EXPERIENCE.map((exp, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: "32px", marginBottom: i < EXPERIENCE.length - 1 ? "0" : "0", position: "relative" }}>
            {/* Left: period */}
            <div style={{ paddingTop: "4px", textAlign: "right" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "rgba(255,255,255,0.25)", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
                {exp.period}
              </span>
            </div>

            {/* Right: content with line */}
            <div style={{ position: "relative", paddingBottom: i < EXPERIENCE.length - 1 ? "48px" : "0", paddingLeft: "24px" }}>
              {/* Vertical line */}
              {i < EXPERIENCE.length - 1 && (
                <div style={{ position: "absolute", left: "0", top: "10px", bottom: "0", width: "1px", background: "rgba(255,255,255,0.07)" }} />
              )}
              {/* Dot */}
              <div style={{ position: "absolute", left: "-4px", top: "6px", width: "9px", height: "9px", borderRadius: "50%", background: exp.color, opacity: 0.85, boxShadow: `0 0 10px ${exp.color}60` }} />

              <div style={{ fontFamily: "var(--font-body)", fontSize: "17px", fontWeight: 500, color: "rgba(255,255,255,0.88)", marginBottom: "4px", lineHeight: 1.3 }}>
                {exp.role}
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: exp.color, opacity: 0.75, letterSpacing: "0.08em", marginBottom: "10px" }}>
                {exp.company}
              </div>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", lineHeight: 1.7, color: "rgba(255,255,255,0.38)", fontWeight: 300 }}>
                {exp.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
