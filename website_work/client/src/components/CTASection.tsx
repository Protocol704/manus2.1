/*
 * CTA SECTION — "Discovery Call Booking"
 * Design: Dark Cyber — #0c1019, #11151f, #00ffab, #089ce6, #ffffff
 *
 * ══════════════════════════════════════════════════════════════════
 * CONFIGURAÇÃO DO EMAILJS — Siga os passos abaixo:
 *
 * 1. Aceda a https://www.emailjs.com e crie uma conta gratuita
 * 2. Em "Email Services", clique "Add New Service" e ligue o seu Gmail/Outlook
 * 3. Anote o "Service ID" (ex: "service_abc123")
 * 4. Em "Email Templates", crie um novo template.
 *    Use estas variáveis no template:
 *      {{from_name}}   — nome do lead
 *      {{from_email}}  — email do lead
 *      {{company}}     — empresa
 *      {{revenue}}     — faturação mensal
 *      {{challenge}}   — maior desafio
 *      {{to_email}}    — o seu email de destino
 * 5. Anote o "Template ID" (ex: "template_xyz789")
 * 6. Em "Account" → "General", copie a "Public Key" (ex: "user_AbCdEfGhIj")
 * 7. Substitua os 3 valores EMAILJS_* abaixo pelos seus dados reais
 * ══════════════════════════════════════════════════════════════════
 */
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

// ✏️ SUBSTITUA pelos seus dados do EmailJS
const EMAILJS_SERVICE_ID  = "SEU_SERVICE_ID_AQUI";
const EMAILJS_TEMPLATE_ID = "SEU_TEMPLATE_ID_AQUI";
const EMAILJS_PUBLIC_KEY  = "SUA_PUBLIC_KEY_AQUI";
// ✏️ O email onde quer receber os leads
const RECIPIENT_EMAIL     = "SEU_EMAIL_AQUI@exemplo.com";

// Carrega o SDK do EmailJS via CDN (sem necessidade de npm install)
function loadEmailJS(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).emailjs) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
    script.onload = () => {
      (window as any).emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      resolve();
    };
    script.onerror = () => reject(new Error("Falha ao carregar EmailJS"));
    document.head.appendChild(script);
  });
}

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    revenue: "",
    challenge: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await loadEmailJS();

      const templateParams = {
        from_name:  formData.name,
        from_email: formData.email,
        company:    formData.company,
        revenue:    formData.revenue,
        challenge:  formData.challenge || "Não especificado",
        to_email:   RECIPIENT_EMAIL,
        reply_to:   formData.email,
      };

      const result = await (window as any).emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      if (result.status === 200) {
        setSubmitted(true);
      } else {
        throw new Error("Resposta inesperada do servidor de email");
      }
    } catch (err: any) {
      console.error("EmailJS error:", err);
      setError(
        "Não foi possível enviar o formulário. Por favor, tente novamente ou entre em contacto diretamente."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(0,255,171,0.1)",
    borderRadius: "1rem",
    padding: "14px 18px",
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: 14,
    color: "#ffffff",
    outline: "none",
    transition: "border-color 0.3s, box-shadow 0.3s",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "'Space Mono', monospace",
    fontSize: 10,
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.3)",
    marginBottom: 8,
    display: "block",
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,255,171,0.3)";
    e.currentTarget.style.boxShadow = "0 0 15px rgba(0,255,171,0.1)";
  };
  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,255,171,0.1)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <section id="agendar" ref={ref} style={{ position: "relative", padding: "6rem 0 7rem", background: "#0c1019", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 1, background: "linear-gradient(90deg, transparent, #00ffab, transparent)" }} />

      {/* Background glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,255,171,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "72rem", margin: "0 auto", padding: "0 1.5rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 64, alignItems: "start" }} className="lg:!grid-cols-2">
          {/* Left: Copy */}
          <div
            style={{
              transition: "opacity 0.8s ease, transform 0.8s ease",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <span style={{ display: "inline-block", width: 32, height: 1, background: "#00ffab" }} />
              <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "#00ffab" }}>
                {t("cta.label")}
              </span>
            </div>

            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: "clamp(1.75rem, 4vw, 3rem)", lineHeight: 1.15, marginBottom: 24, letterSpacing: "-0.03em" }}>
              {t("cta.title1")}{" "}
              <span style={{ fontFamily: "'DM Serif Display', serif", fontStyle: "italic", color: "#00ffab", textShadow: "0 0 40px rgba(0,255,171,0.3)" }}>
                {t("cta.title2")}
              </span>
            </h2>

            <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.45)", fontSize: "clamp(0.9rem, 1.5vw, 1.125rem)", lineHeight: 1.7, marginBottom: 40 }}>
              {t("cta.desc")}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[t("cta.expect.1"), t("cta.expect.2"), t("cta.expect.3"), t("cta.expect.4")].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: i % 2 === 0 ? "#00ffab" : "#089ce6", flexShrink: 0, boxShadow: `0 0 8px ${i % 2 === 0 ? "rgba(0,255,171,0.4)" : "rgba(8,156,230,0.4)"}` }} />
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.15)", marginTop: 40 }}>
              {t("cta.note")}
            </p>
          </div>

          {/* Right: Form */}
          <div
            style={{
              transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(40px)",
            }}
          >
            <div
              className="card-hover"
              style={{
                background: "#11151f",
                border: "1px solid rgba(0,255,171,0.08)",
                borderRadius: "2rem",
                padding: "clamp(1.5rem, 3vw, 2.5rem)",
                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 40px rgba(0,255,171,0.03)",
              }}
            >
              {!submitted ? (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ textAlign: "center", marginBottom: 8 }}>
                    <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: 18, marginBottom: 4 }}>
                      {t("cta.form.title")}
                    </h3>
                    <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>
                      {t("cta.form.sub")}
                    </p>
                  </div>

                  <div>
                    <label style={labelStyle}>{t("cta.form.name")}</label>
                    <input
                      type="text"
                      required
                      placeholder={t("cta.form.name.ph")}
                      style={inputStyle}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>{t("cta.form.email")}</label>
                    <input
                      type="email"
                      required
                      placeholder="email@empresa.com"
                      style={inputStyle}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>{t("cta.form.company")}</label>
                    <input
                      type="text"
                      required
                      placeholder={t("cta.form.company.ph")}
                      style={inputStyle}
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>{t("cta.form.revenue")}</label>
                    <select
                      required
                      style={{ ...inputStyle, cursor: "pointer", appearance: "none" }}
                      value={formData.revenue}
                      onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    >
                      <option value="" style={{ background: "#11151f" }}>{t("cta.form.select")}</option>
                      <option value="R$50k - R$200k/mês"  style={{ background: "#11151f" }}>R$50k - R$200k/mês</option>
                      <option value="R$200k - R$500k/mês" style={{ background: "#11151f" }}>R$200k - R$500k/mês</option>
                      <option value="R$500k - R$1M/mês"   style={{ background: "#11151f" }}>R$500k - R$1M/mês</option>
                      <option value="R$1M+/mês"           style={{ background: "#11151f" }}>R$1M+/mês</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>{t("cta.form.challenge")}</label>
                    <textarea
                      rows={3}
                      placeholder={t("cta.form.challenge.ph")}
                      style={{ ...inputStyle, resize: "vertical" }}
                      value={formData.challenge}
                      onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>

                  {/* Mensagem de erro */}
                  {error && (
                    <div
                      style={{
                        background: "rgba(230, 59, 46, 0.08)",
                        border: "1px solid rgba(230, 59, 46, 0.2)",
                        borderRadius: "0.75rem",
                        padding: "12px 16px",
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: 13,
                        color: "#e63b2e",
                        lineHeight: 1.5,
                      }}
                    >
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-magnetic"
                    style={{
                      width: "100%",
                      background: loading ? "rgba(0,255,171,0.5)" : "#00ffab",
                      color: "#0c1019",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      padding: "16px",
                      borderRadius: "1rem",
                      border: "none",
                      position: "relative",
                      overflow: "hidden",
                      marginTop: 8,
                      cursor: loading ? "not-allowed" : "pointer",
                      transition: "background 0.3s",
                    }}
                  >
                    {!loading && <span className="btn-bg" style={{ background: "#089ce6" }} />}
                    <span style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                      {loading ? (
                        <>
                          <span
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: "50%",
                              border: "2px solid rgba(12,16,25,0.3)",
                              borderTopColor: "#0c1019",
                              animation: "spin 0.8s linear infinite",
                              display: "inline-block",
                            }}
                          />
                          A enviar...
                        </>
                      ) : (
                        t("cta.submit")
                      )}
                    </span>
                  </button>

                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.15)", textAlign: "center" }}>
                    {t("cta.privacy")}
                  </p>
                </form>
              ) : (
                /* ── Estado de Sucesso ── */
                <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      background: "rgba(0,255,171,0.1)",
                      border: "2px solid #00ffab",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 24px",
                      boxShadow: "0 0 30px rgba(0,255,171,0.2)",
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00ffab" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: "#ffffff", fontSize: 20, marginBottom: 12 }}>
                    {t("cta.success.title")}
                  </h3>
                  <p style={{ fontFamily: "'Space Grotesk', sans-serif", color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.6 }}>
                    {t("cta.success.desc")}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .lg\\:!grid-cols-2 { grid-template-columns: 1fr 1fr !important; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
