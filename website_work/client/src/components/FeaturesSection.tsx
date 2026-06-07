/*
 * FEATURES SECTION — "Interactive Functional Artifacts"
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 */
import { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useLanguage } from "@/contexts/LanguageContext";

/* ─── Card 1: Diagnostic Shuffler ─── */
function DiagnosticShuffler() {
  const [order, setOrder] = useState([0, 1, 2]);
  const { t } = useLanguage();

  const labels = [
    { title: t("feat.shuffle.1"), tag: t("feat.shuffle.1.tag") },
    { title: t("feat.shuffle.2"), tag: t("feat.shuffle.2.tag") },
    { title: t("feat.shuffle.3"), tag: t("feat.shuffle.3.tag") },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setOrder((prev) => {
        const next = [...prev];
        next.unshift(next.pop()!);
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-48 sm:h-56">
      {order.map((idx, position) => (
        <div
          key={idx}
          className="absolute left-0 right-0 transition-all duration-700"
          style={{
            top: position * 16,
            zIndex: 3 - position,
            transform: `scale(${1 - position * 0.04})`,
            opacity: 1 - position * 0.25,
            transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <div
            style={{
              background: "#0c1019",
              border: "1px solid rgba(0,255,171,0.1)",
              borderRadius: "1.2rem",
              padding: "1.25rem",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#00ffab" }}>
                {t("hero.label").includes("Briefing") ? "Etapa" : "Stage"} {idx + 1}
              </span>
              <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ffab" }} />
            </div>
            <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, color: "#ffffff", fontSize: 14, marginBottom: 4 }}>
              {labels[idx].title}
            </h4>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.3)" }}>
              {labels[idx].tag}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── Card 2: Telemetry Typewriter ─── */
function TelemetryTypewriter() {
  const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const { t } = useLanguage();

  const messages = [
    t("feat.type.1"),
    t("feat.type.2"),
    t("feat.type.3"),
    t("feat.type.4"),
    t("feat.type.5"),
  ];

  useEffect(() => {
    let charIndex = 0;
    const currentMsg = messages[lineIndex % messages.length];
    setText("");

    const typeInterval = setInterval(() => {
      if (charIndex < currentMsg.length) {
        setText(currentMsg.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setLineIndex((prev) => prev + 1);
        }, 2000);
      }
    }, 35);

    return () => clearInterval(typeInterval);
  }, [lineIndex]);

  return (
    <div
      style={{
        background: "#0c1019",
        borderRadius: "1.2rem",
        padding: "1.25rem",
        height: "12rem",
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(0,255,171,0.08)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
        <span className="pulse-dot" style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ffab" }} />
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#00ffab" }}>
          {t("feat.live")}
        </span>
      </div>
      <div style={{ flex: 1, overflow: "hidden" }}>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
          <span style={{ color: "#00ffab" }}>$</span> {text}
          <span className="cursor-blink" style={{ color: "#00ffab" }}>▌</span>
        </p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: "rgba(255,255,255,0.15)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Protocol 704 // Telemetria
        </span>
      </div>
    </div>
  );
}

/* ─── Card 3: Cursor Protocol Scheduler ─── */
function CursorScheduler() {
  const [activeDay, setActiveDay] = useState(-1);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showCursor, setShowCursor] = useState(false);
  const [saved, setSaved] = useState(false);
  const { t } = useLanguage();
  const days = ["S", "T", "Q", "Q", "S", "S", "D"];
  const cancelRef = useRef(false);

  useEffect(() => {
    cancelRef.current = false;

    const delay = (ms: number) =>
      new Promise<void>((resolve) => {
        setTimeout(() => {
          if (!cancelRef.current) resolve();
        }, ms);
      });

    const sequence = async () => {
      while (!cancelRef.current) {
        setShowCursor(true);
        setSaved(false);
        setActiveDay(-1);

        const targetDay = Math.floor(Math.random() * 7);
        const baseX = 20 + targetDay * 38;
        const baseY = 80;

        for (let step = 0; step <= 10; step++) {
          if (cancelRef.current) return;
          await delay(50);
          setCursorPos({ x: (baseX * step) / 10, y: (baseY * step) / 10 });
        }

        await delay(300);
        if (cancelRef.current) return;
        setActiveDay(targetDay);

        await delay(800);
        if (cancelRef.current) return;

        for (let step = 0; step <= 10; step++) {
          if (cancelRef.current) return;
          await delay(50);
          setCursorPos({
            x: baseX + ((120 - baseX) * step) / 10,
            y: baseY + ((140 - baseY) * step) / 10,
          });
        }

        await delay(300);
        if (cancelRef.current) return;
        setSaved(true);

        await delay(2000);
        if (cancelRef.current) return;
        setShowCursor(false);

        await delay(1000);
      }
    };

    sequence();
    return () => { cancelRef.current = true; };
  }, []);

  return (
    <div
      style={{
        background: "#0c1019",
        border: "1px solid rgba(0,255,171,0.08)",
        borderRadius: "1.2rem",
        padding: "1.25rem",
        height: "12rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
          {t("feat.schedule")}
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, marginBottom: 20 }}>
        {days.map((day, i) => (
          <div
            key={i}
            style={{
              aspectRatio: "1",
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontFamily: "'Space Mono', monospace",
              transition: "all 0.3s",
              background: activeDay === i ? "#00ffab" : "rgba(255,255,255,0.03)",
              color: activeDay === i ? "#0c1019" : "rgba(255,255,255,0.3)",
              transform: activeDay === i ? "scale(0.95)" : "scale(1)",
              boxShadow: activeDay === i ? "0 0 15px rgba(0,255,171,0.3)" : "none",
            }}
          >
            {day}
          </div>
        ))}
      </div>

      <button
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 10,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          padding: "6px 16px",
          borderRadius: 8,
          border: "none",
          transition: "all 0.3s",
          background: saved ? "#00ffab" : "rgba(255,255,255,0.05)",
          color: saved ? "#0c1019" : "rgba(255,255,255,0.2)",
          boxShadow: saved ? "0 0 15px rgba(0,255,171,0.3)" : "none",
        }}
      >
        {saved ? t("feat.saved") : t("feat.save")}
      </button>

      {showCursor && (
        <svg
          style={{
            position: "absolute",
            left: cursorPos.x,
            top: cursorPos.y,
            width: 20,
            height: 24,
            pointerEvents: "none",
            transition: "all 0.2s ease-out",
          }}
          viewBox="0 0 20 24"
          fill="none"
        >
          <path
            d="M1 1L1 18L5.5 14L10 22L13 20.5L8.5 12.5L14 11L1 1Z"
            fill="#00ffab"
            stroke="#0c1019"
            strokeWidth="1"
          />
        </svg>
      )}
    </div>
  );
}

/* ─── Main Features Section ─── */
export default function FeaturesSection() {
  const { ref, isVisible } = useScrollReveal(0.1);
  const { t } = useLanguage();

  const features = [
    {
      code: "P-004.1",
      title: t("feat.1.title"),
      desc: t("feat.1.desc"),
      component: <DiagnosticShuffler />,
    },
    {
      code: "P-004.2",
      title: t("feat.2.title"),
      desc: t("feat.2.desc"),
      component: <TelemetryTypewriter />,
    },
    {
      code: "P-004.3",
      title: t("feat.3.title"),
      desc: t("feat.3.desc"),
      component: <CursorScheduler />,
    },
  ];

  return (
    <section id="metodo" ref={ref} style={{ position: "relative", padding: "6rem 0 7rem", background: "#0c1019" }}>
      <div style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 1.5rem" }}>
        {/* Label */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <span style={{ display: "inline-block", width: 32, height: 1, background: "#00ffab" }} />
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#00ffab" }}>
            {t("feat.label")}
          </span>
        </div>

        {/* Heading */}
        <div
          style={{
            marginBottom: 64,
            maxWidth: "40rem",
            transition: "opacity 0.8s ease, transform 0.8s ease",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: "clamp(1.5rem, 3vw, 2.25rem)", marginBottom: 16, letterSpacing: "-0.03em" }}>
            {t("feat.title1")}{" "}
            <span style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", color: "#00ffab" }}>
              {t("feat.title2")}
            </span>
          </h2>
          <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)" }}>
            {t("feat.sub")}
          </p>
        </div>

        {/* Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {features.map((feature, i) => (
            <div
              key={i}
              className="card-hover"
              style={{
                background: "#11151f",
                borderRadius: "2rem",
                padding: "clamp(1.5rem, 3vw, 2rem)",
                border: "1px solid rgba(0,255,171,0.06)",
                transition: `opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s, box-shadow 0.5s ease, border-color 0.5s ease`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(50px)",
              }}
            >
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#089ce6", marginBottom: 16, display: "block" }}>
                {feature.code}
              </span>
              <div style={{ marginBottom: 24 }}>{feature.component}</div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: "1.125rem", marginBottom: 8 }}>
                {feature.title}
              </h3>
              <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.6 }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
