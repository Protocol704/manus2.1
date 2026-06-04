/*
 * FOOTER — Protocol 704
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 */
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer style={{ position: "relative", background: "#0c1019", borderTop: "1px solid rgba(0,255,171,0.06)", padding: "3rem 0 2rem" }}>
      <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }} className="md-row">
          {/* Left */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18, color: "#ffffff", letterSpacing: "-0.03em" }}>
                Protocol
              </span>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 18, fontWeight: 700, color: "#00ffab" }}>
                704
              </span>
            </div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.25)", fontSize: 13, maxWidth: 320 }}>
              {t("footer.desc")}
            </p>
          </div>

          {/* Right */}
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            {[
              { label: t("nav.method"), href: "#metodo" },
              { label: t("nav.protocol"), href: "#protocolo" },
              { label: t("nav.proof"), href: "#prova-social" },
              { label: t("nav.cta"), href: "#agendar" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.3)",
                  textDecoration: "none",
                  transition: "color 0.3s, transform 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#00ffab";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(255,255,255,0.3)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.15)" }}>
            {t("footer.copy")}
          </p>
          <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.1)" }}>
            {t("footer.tag")}
          </p>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .md-row { flex-direction: row !important; align-items: center !important; justify-content: space-between !important; }
        }
      `}</style>
    </footer>
  );
}
