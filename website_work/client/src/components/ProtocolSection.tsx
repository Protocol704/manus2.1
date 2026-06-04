/*
 * PROTOCOL SECTION — "Execution Protocol"
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 */
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const CARD_1_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663214569944/P22uXkqKDQJ3umrvjtDPnj/protocol-card-1-8VSWrvJNgoLwJwdLVTwLFV.webp";
const CARD_2_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663214569944/P22uXkqKDQJ3umrvjtDPnj/protocol-card-2-n8A9aHb4ntnkeUWmPMqSzU.webp";
const CARD_3_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663214569944/P22uXkqKDQJ3umrvjtDPnj/protocol-card-3-3SK9PfofcBXTBNnDWioijM.webp";

function StepCard({ stepIndex, image, isReversed }: { stepIndex: number; image: string; isReversed: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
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
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const n = stepIndex + 1;
  const code = t(`proto.${n}.code`);
  const title = t(`proto.${n}.title`);
  const sub = t(`proto.${n}.sub`);
  const desc = t(`proto.${n}.desc`);
  const details = [t(`proto.${n}.d1`), t(`proto.${n}.d2`), t(`proto.${n}.d3`), t(`proto.${n}.d4`)];

  const accentColor = stepIndex === 0 ? "#00ffab" : stepIndex === 1 ? "#089ce6" : "#00ffab";

  return (
    <div
      ref={ref}
      style={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "2rem",
        alignItems: "center",
        transition: "opacity 0.8s ease, transform 0.8s ease",
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(60px)",
      }}
      className="lg:!grid-cols-2 lg:!gap-12"
    >
      {/* Image */}
      <div style={{ order: isReversed ? 2 : 1 }} className={isReversed ? "lg:!order-2" : ""}>
        <div
          className="card-hover"
          style={{
            position: "relative",
            borderRadius: "2rem",
            overflow: "hidden",
            aspectRatio: "1",
            maxWidth: "28rem",
            margin: "0 auto",
            border: `1px solid ${accentColor}15`,
          }}
        >
          <img src={image} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,16,25,0.6) 0%, transparent 50%)" }} />
          <span style={{ position: "absolute", bottom: 16, left: 16, fontFamily: "'Space Mono', monospace", fontSize: 11, color: "rgba(255,255,255,0.5)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            {code}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ order: isReversed ? 1 : 2 }} className={isReversed ? "lg:!order-1" : ""}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: accentColor, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12, display: "block" }}>
          {code}
        </span>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", marginBottom: 8, letterSpacing: "-0.03em" }}>
          {title}
        </h3>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.3)", fontSize: 14, marginBottom: 16 }}>
          {sub}
        </p>
        <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
          {desc}
        </p>

        <ul style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {details.map((detail, j) => (
            <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: accentColor, marginTop: 7, flexShrink: 0, boxShadow: `0 0 8px ${accentColor}40` }} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.45)", fontSize: 14 }}>
                {detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ProtocolSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const images = [CARD_1_IMG, CARD_2_IMG, CARD_3_IMG];

  return (
    <section id="protocolo" ref={ref} style={{ position: "relative", padding: "6rem 0 7rem", background: "#0c1019" }}>
      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #00ffab, transparent)", width: "100%" }} />

      <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "4rem 1.5rem 0" }}>
        {/* Label */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ display: "inline-block", width: 32, height: 1, background: "#00ffab" }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#00ffab" }}>
            {t("proto.label")}
          </span>
        </div>

        {/* Heading */}
        <div
          style={{
            marginBottom: 80,
            maxWidth: "48rem",
            transition: "opacity 0.8s ease, transform 0.8s ease",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", marginBottom: 16, letterSpacing: "-0.03em" }}>
            {t("proto.title1")}{" "}
            <span style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", color: "#00ffab", textShadow: "0 0 40px rgba(0,255,171,0.2)" }}>
              {t("proto.title2")}
            </span>
          </h2>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)" }}>
            {t("proto.sub")}
          </p>
        </div>

        {/* Steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: "5rem" }}>
          {[0, 1, 2].map((i) => (
            <StepCard key={i} stepIndex={i} image={images[i]} isReversed={i % 2 !== 0} />
          ))}
        </div>
      </div>

      <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #089ce6, transparent)", width: "100%", marginTop: "6rem" }} />

      <style>{`
        @media (min-width: 1024px) {
          .lg\\:!grid-cols-2 { grid-template-columns: 1fr 1fr !important; }
          .lg\\:!gap-12 { gap: 3rem !important; }
          .lg\\:!order-1 { order: 1 !important; }
          .lg\\:!order-2 { order: 2 !important; }
        }
      `}</style>
    </section>
  );
}
