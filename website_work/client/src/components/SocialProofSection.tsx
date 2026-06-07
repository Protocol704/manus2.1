/*
 * SOCIAL PROOF SECTION — "Field Data"
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 */
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

function CountUp({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [display, setDisplay] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const numMatch = target.match(/[\d.]+/);
    if (!numMatch) return;

    const num = parseFloat(numMatch[0]);
    const prefix = target.slice(0, target.indexOf(numMatch[0]));
    const postfix = target.slice(target.indexOf(numMatch[0]) + numMatch[0].length);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const duration = 2000;
          const startTime = Date.now();

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = num * eased;

            if (num >= 10) {
              setDisplay(`${prefix}${Math.round(current)}${postfix}`);
            } else {
              setDisplay(`${prefix}${current.toFixed(1)}${postfix}`);
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplay(target);
            }
          };

          animate();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700 }}>
      {display}
      {suffix && <span style={{ color: "#00ffab" }}>{suffix}</span>}
    </span>
  );
}

export default function SocialProofSection() {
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
      { threshold: 0.08 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const metrics = [
    { value: "R$2.3M", label: t("social.m1"), suffix: "+", color: "#00ffab" },
    { value: "47", label: t("social.m2"), suffix: "", color: "#089ce6" },
    { value: "34%", label: t("social.m3"), suffix: "", color: "#00ffab" },
    { value: "< 90", label: t("social.m4"), suffix: " dias", color: "#089ce6" },
  ];

  const testimonials = [
    { badge: "-41% CAC", text: t("social.t1"), name: "Ricardo M.", role: "CEO, Consultoria de Gestão" },
    { badge: "+28% Ticket Médio", text: t("social.t2"), name: "Fernanda L.", role: "Diretora Comercial, SaaS B2B" },
    { badge: "+R$127k/mês", text: t("social.t3"), name: "André S.", role: "Fundador, Agência de Serviços" },
  ];

  return (
    <section id="prova-social" ref={ref} style={{ position: "relative", padding: "6rem 0 7rem", background: "#11151f" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 1, background: "linear-gradient(90deg, transparent, #089ce6, transparent)" }} />

      <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Label */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ display: "inline-block", width: 32, height: 1, background: "#089ce6" }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#089ce6" }}>
            {t("social.label")}
          </span>
        </div>

        {/* Heading */}
        <div
          style={{
            marginBottom: 48,
            maxWidth: "40rem",
            transition: "opacity 0.8s ease, transform 0.8s ease",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", marginBottom: 16, letterSpacing: "-0.03em" }}>
            {t("social.title1")}{" "}
            <span style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", color: "#00ffab", textShadow: "0 0 40px rgba(0,255,171,0.2)" }}>
              {t("social.title2")}
            </span>
          </h2>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)" }}>
            {t("social.sub")}
          </p>
        </div>

        {/* Metrics Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24, marginBottom: 64 }}>
          {metrics.map((metric, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "1.5rem",
                padding: "2rem",
                textAlign: "center",
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s, box-shadow 0.5s ease, border-color 0.5s ease`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
              }}
            >
              <p style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", color: metric.color, marginBottom: 8, textShadow: `0 0 30px ${metric.color}30` }}>
                <CountUp target={metric.value} suffix={metric.suffix} />
              </p>
              <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {testimonials.map((item, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: "rgba(0,255,171,0.02)",
                border: "1px solid rgba(0,255,171,0.08)",
                borderRadius: "2rem",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                transition: `opacity 0.7s ease ${0.2 + i * 0.15}s, transform 0.7s ease ${0.2 + i * 0.15}s, box-shadow 0.5s ease, border-color 0.5s ease`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#00ffab",
                  background: "rgba(0,255,171,0.1)",
                  padding: "4px 12px",
                  borderRadius: 9999,
                  marginBottom: 16,
                  border: "1px solid rgba(0,255,171,0.15)",
                  alignSelf: "flex-start",
                }}
              >
                {item.badge}
              </span>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.7, marginBottom: 20, fontStyle: "italic", flex: 1 }}>
                "{item.text}"
              </p>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 16 }}>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, color: "#ffffff", fontSize: 14 }}>
                  {item.name}
                </p>
                <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 1, background: "linear-gradient(90deg, transparent, #00ffab, transparent)" }} />
    </section>
  );
}
