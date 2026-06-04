/*
 * HERO SECTION — "The Opening Shot"
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 * Full-bleed hero with dramatic typography and CSS animations
 */
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663214569944/P22uXkqKDQJ3umrvjtDPnj/hero-bg_71613b32.jpg";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        width: "100%",
        height: "100dvh",
        minHeight: 600,
        overflow: "hidden",
        background: "#0c1019",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4,
          transition: "opacity 1.5s ease",
        }}
      />
      {/* Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, #0c1019 0%, rgba(12,16,25,0.8) 40%, rgba(12,16,25,0.5) 100%)",
        }}
      />
      {/* Subtle scan line effect */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,171,0.015) 2px, rgba(0,255,171,0.015) 4px)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "0 clamp(1.5rem, 5vw, 4rem) clamp(3rem, 8vh, 6rem)",
          maxWidth: 900,
        }}
      >
        {/* Protocol Label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          <span style={{ display: "inline-block", width: 32, height: 1, background: "#00ffab" }} />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#00ffab",
            }}
          >
            {t("hero.label")}
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.4s, transform 0.8s ease 0.4s",
          }}
        >
          <span
            style={{
              display: "block",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              lineHeight: 1.1,
              color: "rgba(255,255,255,0.85)",
              letterSpacing: "-0.03em",
            }}
          >
            {t("hero.line1")}
          </span>
          <span
            style={{
              display: "block",
              fontFamily: "'DM Serif Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              lineHeight: 1,
              color: "#00ffab",
              marginTop: 4,
              textShadow: "0 0 60px rgba(0,255,171,0.3), 0 0 120px rgba(0,255,171,0.1)",
            }}
          >
            {t("hero.line2")}
          </span>
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: "rgba(255,255,255,0.5)",
            fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)",
            lineHeight: 1.7,
            maxWidth: 560,
            marginTop: 24,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
          }}
        >
          {t("hero.sub")}
        </p>

        {/* CTAs */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginTop: 40,
            flexWrap: "wrap",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.8s ease 0.8s, transform 0.8s ease 0.8s",
          }}
        >
          <button
            onClick={() => {
              const el = document.getElementById("agendar");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-magnetic"
            style={{
              background: "#00ffab",
              color: "#0c1019",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
              padding: "14px 32px",
              borderRadius: "2rem",
              border: "none",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <span className="btn-bg" style={{ background: "#089ce6" }} />
            <span style={{ position: "relative", zIndex: 10 }}>{t("hero.cta")}</span>
          </button>

          <button
            onClick={() => {
              const el = document.getElementById("vsl");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.4)",
              background: "none",
              border: "none",
              display: "flex",
              alignItems: "center",
              gap: 8,
              transition: "color 0.3s, transform 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#089ce6";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,255,255,0.4)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            — {t("hero.secondary")}
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          right: 32,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          opacity: loaded ? 0.4 : 0,
          transition: "opacity 1s ease 1.2s",
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 9,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#00ffab",
            writingMode: "vertical-rl",
          }}
        >
          SCROLL
        </span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #00ffab, transparent)" }} />
      </div>
    </section>
  );
}
