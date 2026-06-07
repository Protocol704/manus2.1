/*
 * VSL SECTION — Video Sales Letter
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 *
 * ──────────────────────────────────────────────────────────────────
 * CONFIGURAÇÃO DO VÍDEO:
 * Substitua o valor abaixo pelo ID do seu vídeo do YouTube.
 * Exemplo: se o link for https://www.youtube.com/watch?v=dQw4w9WgXcQ
 * o ID é: dQw4w9WgXcQ
 * ──────────────────────────────────────────────────────────────────
 */
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

// ✏️ SUBSTITUA AQUI pelo ID do seu vídeo do YouTube
const YOUTUBE_VIDEO_ID = "SEU_ID_DO_YOUTUBE_AQUI";

export default function VSLSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="vsl"
      ref={sectionRef}
      style={{ position: "relative", background: "#11151f", padding: "5rem 0 6rem" }}
    >
      {/* Top border glow */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #00ffab, transparent)", width: "100%", marginBottom: "3rem" }} />

      <div
        style={{
          maxWidth: "56rem",
          margin: "0 auto",
          padding: "0 clamp(1.5rem, 4vw, 2.5rem)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? "translateY(0)" : "translateY(40px)",
        }}
      >
        {/* Label */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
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
            {t("vsl.label")}
          </span>
        </div>

        {/* Heading */}
        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 700,
            color: "#ffffff",
            fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
            marginBottom: 12,
            letterSpacing: "-0.03em",
          }}
        >
          {t("vsl.title")}
        </h2>
        <p
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: "rgba(255,255,255,0.45)",
            fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)",
            marginBottom: 40,
            maxWidth: 560,
            lineHeight: 1.6,
          }}
        >
          {t("vsl.sub")}
        </p>

        {/* Video Container */}
        <div
          className="card-hover"
          style={{
            position: "relative",
            borderRadius: "2rem",
            overflow: "hidden",
            border: "1px solid rgba(0,255,171,0.1)",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 40px rgba(0,255,171,0.05)",
            background: "#0c1019",
            aspectRatio: "16/9",
          }}
        >
          {!playing ? (
            /* ── Thumbnail / Play Button ── */
            <button
              onClick={() => setPlaying(true)}
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                background: "none",
                border: "none",
                width: "100%",
                cursor: "pointer",
              }}
            >
              {/* YouTube Thumbnail (carrega automaticamente via ID) */}
              <img
                src={`https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/maxresdefault.jpg`}
                alt="VSL thumbnail"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.5,
                }}
                onError={(e) => {
                  // Fallback para hqdefault se maxresdefault não existir
                  (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`;
                }}
              />
              {/* Gradient overlay sobre thumbnail */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(12,16,25,0.7) 0%, rgba(12,16,25,0.3) 100%)",
                }}
              />

              {/* Play Button */}
              <div style={{ position: "relative", zIndex: 2 }}>
                <div
                  style={{
                    position: "absolute",
                    inset: -20,
                    borderRadius: "50%",
                    border: "1px solid rgba(0,255,171,0.15)",
                    animation: "pulse-ring 2s ease-out infinite",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: -40,
                    borderRadius: "50%",
                    border: "1px solid rgba(0,255,171,0.08)",
                    animation: "pulse-ring 2s ease-out infinite 0.5s",
                  }}
                />
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    border: "2px solid #00ffab",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(0,255,171,0.05)",
                    transition: "background 0.3s, transform 0.3s, box-shadow 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(0,255,171,0.15)";
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.boxShadow = "0 0 30px rgba(0,255,171,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(0,255,171,0.05)";
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <svg width="24" height="28" viewBox="0 0 24 28" fill="none" style={{ marginLeft: 4 }}>
                    <path d="M24 14L0 28V0L24 14Z" fill="#00ffab" />
                  </svg>
                </div>
              </div>

              <span
                style={{
                  position: "relative",
                  zIndex: 2,
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.5)",
                  marginTop: 8,
                }}
              >
                {t("vsl.play")}
              </span>
            </button>
          ) : (
            /* ── YouTube iFrame embed ── */
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&color=white&iv_load_policy=3`}
              title="Protocol 704 — VSL"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
            />
          )}
        </div>

        <p
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 10,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.2)",
            marginTop: 24,
            textAlign: "center",
          }}
        >
          {t("vsl.note")}
        </p>
      </div>

      {/* Bottom border glow */}
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #089ce6, transparent)", width: "100%", marginTop: "4rem" }} />

      <style>{`
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
