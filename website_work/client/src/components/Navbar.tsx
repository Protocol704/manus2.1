/*
 * NAVBAR — "The Floating Island"
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 * Pill-shaped fixed container, morphs on scroll, language switcher
 */
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: t("nav.method"), id: "metodo" },
    { label: t("nav.differential"), id: "filosofia" },
    { label: t("nav.protocol"), id: "protocolo" },
    { label: t("nav.results"), id: "prova-social" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 16,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 50,
        borderRadius: 9999,
        padding: "12px 24px",
        transition: "all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        background: scrolled ? "rgba(12,16,25,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(24px) saturate(1.2)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(24px) saturate(1.2)" : "none",
        border: scrolled ? "1px solid rgba(0,255,171,0.1)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.3), 0 0 40px rgba(0,255,171,0.03)" : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="glow-hover"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 15,
            letterSpacing: "-0.03em",
            color: "#ffffff",
            background: "none",
            border: "none",
            whiteSpace: "nowrap",
          }}
        >
          PROTOCOL<span style={{ color: "#00ffab" }}> 704</span>
        </button>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: 24 }}>
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.5)",
                background: "none",
                border: "none",
                transition: "color 0.3s, transform 0.3s, text-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#00ffab";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.textShadow = "0 0 12px rgba(0,255,171,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.textShadow = "none";
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Language Switcher */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
            borderRadius: 9999,
            border: "1px solid rgba(255,255,255,0.1)",
            overflow: "hidden",
          }}
        >
          {(["pt", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                padding: "5px 10px",
                border: "none",
                background: lang === l ? "#00ffab" : "transparent",
                color: lang === l ? "#0c1019" : "rgba(255,255,255,0.4)",
                fontWeight: lang === l ? 700 : 400,
                transition: "all 0.3s ease",
              }}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => scrollTo("agendar")}
          className="hidden sm:block btn-magnetic"
          style={{
            background: "#00ffab",
            color: "#0c1019",
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            fontSize: 13,
            padding: "8px 20px",
            borderRadius: 9999,
            border: "none",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <span className="btn-bg" style={{ background: "#089ce6" }} />
          <span style={{ position: "relative", zIndex: 10 }}>{t("nav.cta")}</span>
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          style={{ display: "flex", flexDirection: "column", gap: 4, padding: 4, background: "none", border: "none" }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: 20,
                height: 2,
                background: "#00ffab",
                transition: "all 0.3s",
                transform:
                  menuOpen && i === 0
                    ? "rotate(45deg) translateY(6px)"
                    : menuOpen && i === 2
                    ? "rotate(-45deg) translateY(-6px)"
                    : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            marginTop: 16,
            paddingBottom: 16,
            paddingTop: 16,
            borderTop: "1px solid rgba(0,255,171,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#ffffff",
                background: "none",
                border: "none",
                textAlign: "left",
              }}
            >
              {link.label}
            </button>
          ))}
          {/* Mobile language switcher */}
          <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
            {(["pt", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  padding: "4px 12px",
                  borderRadius: 9999,
                  border: lang === l ? "1px solid #00ffab" : "1px solid rgba(255,255,255,0.1)",
                  background: lang === l ? "#00ffab" : "transparent",
                  color: lang === l ? "#0c1019" : "rgba(255,255,255,0.5)",
                  fontWeight: lang === l ? 700 : 400,
                }}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            onClick={() => scrollTo("agendar")}
            style={{
              background: "#00ffab",
              color: "#0c1019",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: 12,
              padding: "8px 16px",
              borderRadius: 9999,
              border: "none",
              marginTop: 8,
            }}
          >
            {t("nav.cta")}
          </button>
        </div>
      )}
    </nav>
  );
}
