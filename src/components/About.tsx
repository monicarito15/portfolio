const INFO_ROWS = [
  { label: "BASED IN", value: "Trondheim, Norway" },
  { label: "EDUCATION", value: "Bachelor's in frontend & mobile development, Høyskolen Kristiania (2026)" },
  { label: "BACKGROUND", value: "Bachelor in Graphic Design, ESPOL Ecuador (2006)" },
  { label: "LANGUAGES", value: "Spanish · Norwegian · English" },
  { label: "SHIPPED", value: "5 projects, one live on the App Store" },
  { label: "CERTIFIED", value: "Microsoft 365 Copilot & Agents, Glasspaper (2026)" },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "120px max(48px, calc((100vw - 1152px)/2))", position: "relative", zIndex: 1 }}>
      <div className="grid-about">
        <div>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", color: "rgba(139,92,246,0.7)", marginBottom: "20px" }}>
            001 / ABOUT ME
          </p>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 300, lineHeight: 1.1, letterSpacing: "-0.02em", color: "#eeeef8", marginBottom: "32px" }}>
            Design, code
            <br />
            <span style={{ fontStyle: "italic", fontWeight: 100 }}>and everything in between</span>
          </h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", lineHeight: 1.8, color: "rgba(255,255,255,0.45)", marginBottom: "24px", fontWeight: 300 }}>
            I'm a full-stack developer based in Trondheim, Norway, with a bachelor's degree in frontend and mobile development from Høyskolen Kristiania, and a background in graphic design that shapes how I think about every interface I build.
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", lineHeight: 1.8, color: "rgba(255,255,255,0.45)", marginBottom: "24px", fontWeight: 300 }}>
            I work with React, TypeScript and Azure, and use AI tools like Claude Code actively in my development process. I care about understanding the full picture — from architecture and design to finished product.
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "16px", lineHeight: 1.8, color: "rgba(255,255,255,0.45)", fontWeight: 300 }}>
            I'm especially drawn to <span style={{ color: "rgba(139,92,246,0.9)" }}>automation</span> and <span style={{ color: "rgba(0,212,255,0.9)" }}>AI-driven development</span>, building smarter tools and processes that make a real difference.
          </p>
        </div>

        <div className="bento-card" style={{ padding: "0", overflow: "hidden", alignSelf: "start" }}>
          {INFO_ROWS.map((row, i) => (
            <div key={row.label} style={{
              padding: "20px 28px",
              borderBottom: i < INFO_ROWS.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
            }}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.15em", color: "rgba(255,255,255,0.2)", marginBottom: "6px" }}>
                {row.label}
              </p>
              <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "rgba(255,255,255,0.65)", lineHeight: 1.5, fontWeight: 300 }}>
                {row.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
