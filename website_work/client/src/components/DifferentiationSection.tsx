/*
 * DIFFERENTIATION SECTION — "The Manifesto"
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 */
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DifferentiationSection() {
  const { ref, isVisible } = useScrollReveal(0.08);
  const { t } = useLanguage();

  const problems = [
    { label: t("diff.p1.label"), desc: t("diff.p1.desc") },
    { label: t("diff.p2.label"), desc: t("diff.p2.desc") },
    { label: t("diff.p3.label"), desc: t("diff.p3.desc") },
    { label: t("diff.p4.label"), desc: t("diff.p4.desc") },
  ];

  const solutions = [
    { label: t("diff.s1.label"), desc: t("diff.s1.desc") },
    { label: t("diff.s2.label"), desc: t("diff.s2.desc") },
    { label: t("diff.s3.label"), desc: t("diff.s3.desc") },
    { label: t("diff.s4.label"), desc: t("diff.s4.desc") },
  ];

  return (
    <section id="filosofia" ref={ref} style={{ position: "relative", padding: "6rem 0 7rem", background: "#11151f", overflow: "hidden" }}>
      {/* Top gradient line */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 1, background: "linear-gradient(90deg, transparent, #089ce6, transparent)" }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "72rem", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Label */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ display: "inline-block", width: 32, height: 1, background: "#089ce6" }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#089ce6" }}>
            {t("diff.label")}
          </span>
        </div>

        {/* Manifesto Heading */}
        <div
          style={{
            marginBottom: 64,
            maxWidth: "48rem",
            transition: "opacity 0.8s ease, transform 0.8s ease",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.35)", fontSize: "clamp(1rem, 1.5vw, 1.25rem)", marginBottom: 16 }}>
            {t("diff.intro")}
          </p>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: "clamp(1.75rem, 4vw, 3rem)", lineHeight: 1.15, marginBottom: 16, letterSpacing: "-0.03em" }}>
            {t("diff.headline1")}{" "}
            <span style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", color: "#089ce6", textShadow: "0 0 40px rgba(8,156,230,0.3)" }}>
              {t("diff.headline2")}
            </span>
          </h2>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)", lineHeight: 1.7 }}>
            {t("diff.sub")}
          </p>
        </div>

        {/* Comparison Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 32 }} className="lg:!grid-cols-2">
          {/* Left: Conventional */}
          <div
            style={{
              transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-30px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
                {t("diff.left.title")}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {problems.map((item, i) => (
                <div
                  key={i}
                  className="card-hover"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.05)",
                    borderRadius: "1.5rem",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.15)", marginTop: 2 }}>
                      0{i + 1}
                    </span>
                    <div>
                      <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, color: "rgba(255,255,255,0.6)", fontSize: 15, marginBottom: 4 }}>
                        {item.label}
                      </h4>
                      <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.25)", fontSize: 13, lineHeight: 1.5 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: GJC */}
          <div
            style={{
              transition: "opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(30px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
              <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ffab" }} />
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#00ffab" }}>
                {t("diff.right.title")}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {solutions.map((item, i) => (
                <div
                  key={i}
                  className="card-hover"
                  style={{
                    background: "rgba(0,255,171,0.03)",
                    border: "1px solid rgba(0,255,171,0.1)",
                    borderRadius: "1.5rem",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#00ffab", marginTop: 2 }}>
                      0{i + 1}
                    </span>
                    <div>
                      <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, color: "#ffffff", fontSize: 15, marginBottom: 4 }}>
                        {item.label}
                      </h4>
                      <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: 13, lineHeight: 1.5 }}>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 1, background: "linear-gradient(90deg, transparent, #00ffab, transparent)" }} />

      <style>{`
        @media (min-width: 1024px) {
          .lg\\:!grid-cols-2 { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
