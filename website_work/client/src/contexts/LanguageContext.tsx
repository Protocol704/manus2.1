import { createContext, useContext, useState, type ReactNode } from "react";

type Lang = "pt" | "en";

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.method": { pt: "Método", en: "Method" },
  "nav.differential": { pt: "Diferencial", en: "Differential" },
  "nav.protocol": { pt: "Protocolo", en: "Protocol" },
  "nav.results": { pt: "Resultados", en: "Results" },
  "nav.cta": { pt: "Agendar Diagnóstico", en: "Book Diagnosis" },

  // Hero
  "hero.label": { pt: "P-001 // Briefing Operacional", en: "P-001 // Operational Briefing" },
  "hero.line1": { pt: "Pare de alimentar o", en: "Stop feeding the" },
  "hero.line2": { pt: "roubo invisível.", en: "invisible theft." },
  "hero.sub": {
    pt: "A sua empresa gera tráfego, gera leads, mas o caixa não reflete o esforço. Nós identificamos os gargalos ocultos na jornada de compra e transformamos desperdício em lucro — sem aumentar o investimento em anúncios.",
    en: "Your company generates traffic, generates leads, but the cash doesn't reflect the effort. We identify the hidden bottlenecks in the buying journey and turn waste into profit — without increasing ad spend.",
  },
  "hero.cta": { pt: "Agendar Diagnóstico Gratuito", en: "Book Free Diagnosis" },
  "hero.secondary": { pt: "Ver como funciona", en: "See how it works" },

  // VSL
  "vsl.label": { pt: "P-002 // Inteligência Visual", en: "P-002 // Visual Intelligence" },
  "vsl.title": { pt: "Assista antes de decidir.", en: "Watch before you decide." },
  "vsl.sub": {
    pt: "Em 12 minutos, entenda por que empresas que faturam alto continuam a deixar dinheiro na mesa — e o que fazemos de diferente.",
    en: "In 12 minutes, understand why high-revenue companies keep leaving money on the table — and what we do differently.",
  },
  "vsl.play": { pt: "Clique para reproduzir", en: "Click to play" },
  "vsl.note": { pt: "Sem compromisso. Sem formulários. Apenas clareza.", en: "No commitment. No forms. Just clarity." },
  "vsl.loading": { pt: "A carregar vídeo...", en: "Loading video..." },

  // Features
  "feat.label": { pt: "P-004 // Arsenal Operacional", en: "P-004 // Operational Arsenal" },
  "feat.title1": { pt: "Três alavancas.", en: "Three levers." },
  "feat.title2": { pt: "Um sistema.", en: "One system." },
  "feat.sub": {
    pt: "Cada componente do nosso método foi desenhado para resolver um problema específico que drena o seu caixa — sem que perceba.",
    en: "Each component of our method was designed to solve a specific problem that drains your cash — without you noticing.",
  },
  "feat.1.title": { pt: "Orquestração de Ponta a Ponta", en: "End-to-End Orchestration" },
  "feat.1.desc": {
    pt: "Dominamos toda a jornada — da descoberta à recompra — resolvendo os gargalos invisíveis que o tráfego pago sozinho não consegue alcançar.",
    en: "We master the entire journey — from discovery to repurchase — solving the invisible bottlenecks that paid traffic alone can't reach.",
  },
  "feat.2.title": { pt: "Escopo Flexível por Resultados", en: "Flexible Scope by Results" },
  "feat.2.desc": {
    pt: "Não vendemos listas de tarefas ou posts. Implementamos as alavancas estratégicas que o seu caixa precisa agora para gerar lucro real.",
    en: "We don't sell task lists or posts. We implement the strategic levers your cash needs right now to generate real profit.",
  },
  "feat.3.title": { pt: "Tecnologia e IA Estratégica", en: "Strategic AI & Technology" },
  "feat.3.desc": {
    pt: "Atuamos como orquestradores de inteligência artificial para ganhar velocidade e escala, unindo ferramentas de ponta à estratégia de negócio humana.",
    en: "We act as AI orchestrators to gain speed and scale, combining cutting-edge tools with human business strategy.",
  },
  // Shuffler labels
  "feat.shuffle.1": { pt: "Mapeamento de Fugas", en: "Leak Mapping" },
  "feat.shuffle.1.tag": { pt: "Descoberta → Consideração", en: "Discovery → Consideration" },
  "feat.shuffle.2": { pt: "Análise de Conversão", en: "Conversion Analysis" },
  "feat.shuffle.2.tag": { pt: "Consideração → Decisão", en: "Consideration → Decision" },
  "feat.shuffle.3": { pt: "Retenção & Recompra", en: "Retention & Repurchase" },
  "feat.shuffle.3.tag": { pt: "Pós-venda → Advocacy", en: "Post-sale → Advocacy" },
  // Typewriter messages
  "feat.type.1": {
    pt: "Gargalo detectado: taxa de abandono 73% na etapa de proposta",
    en: "Bottleneck detected: 73% abandonment rate at proposal stage",
  },
  "feat.type.2": {
    pt: "Alavanca identificada: follow-up automatizado reduz churn em 34%",
    en: "Lever identified: automated follow-up reduces churn by 34%",
  },
  "feat.type.3": {
    pt: "Oportunidade: upsell no onboarding gera +28% de LTV",
    en: "Opportunity: onboarding upsell generates +28% LTV",
  },
  "feat.type.4": {
    pt: "Alerta: tempo médio de resposta comercial > 4h — perda estimada: R$47k/mês",
    en: "Alert: average sales response time > 4h — estimated loss: $47k/mo",
  },
  "feat.type.5": {
    pt: "Protocolo ativo: sequência de nutrição reativou 19% dos leads frios",
    en: "Active protocol: nurture sequence reactivated 19% of cold leads",
  },
  "feat.live": { pt: "Feed ao vivo", en: "Live feed" },
  "feat.schedule": { pt: "Agenda Semanal", en: "Weekly Schedule" },
  "feat.save": { pt: "Guardar", en: "Save" },
  "feat.saved": { pt: "Agendado", en: "Scheduled" },

  // Differentiation
  "diff.label": { pt: "P-003 // Análise Comparativa", en: "P-003 // Comparative Analysis" },
  "diff.intro": { pt: "A maioria das empresas foca em:", en: "Most companies focus on:" },
  "diff.headline1": { pt: "Gerar mais tráfego para um sistema que", en: "Generate more traffic for a system that's" },
  "diff.headline2": { pt: "já está partido.", en: "already broken." },
  "diff.sub": {
    pt: "Nós focamos em reparar o sistema primeiro — e só depois escalar. A diferença entre marketing convencional e gestão de jornada de compra não é subtil. É estrutural.",
    en: "We focus on fixing the system first — and only then scaling. The difference between conventional marketing and buying journey management isn't subtle. It's structural.",
  },
  "diff.left.title": { pt: "Marketing Convencional", en: "Conventional Marketing" },
  "diff.right.title": { pt: "Gestão de Jornada de Compra", en: "Buying Journey Management" },
  "diff.p1.label": { pt: "Tráfego Pago", en: "Paid Traffic" },
  "diff.p1.desc": { pt: "Investe mais, mas o custo por aquisição sobe e o retorno cai.", en: "Invests more, but acquisition cost rises and returns drop." },
  "diff.p2.label": { pt: "Funil Genérico", en: "Generic Funnel" },
  "diff.p2.desc": { pt: "Copia templates que funcionaram para outros — mas não para o seu mercado.", en: "Copies templates that worked for others — but not for your market." },
  "diff.p3.label": { pt: "Métricas de Vaidade", en: "Vanity Metrics" },
  "diff.p3.desc": { pt: "Celebra likes e impressões enquanto o caixa continua estagnado.", en: "Celebrates likes and impressions while cash remains stagnant." },
  "diff.p4.label": { pt: "Ações Isoladas", en: "Isolated Actions" },
  "diff.p4.desc": { pt: "Contrata freelancers para tarefas soltas sem visão de sistema.", en: "Hires freelancers for loose tasks without system vision." },
  "diff.s1.label": { pt: "Diagnóstico de Gargalos", en: "Bottleneck Diagnosis" },
  "diff.s1.desc": { pt: "Mapeamos cada ponto de fuga na jornada e priorizamos pelo impacto no caixa.", en: "We map every leak point in the journey and prioritize by cash impact." },
  "diff.s2.label": { pt: "Orquestração Completa", en: "Complete Orchestration" },
  "diff.s2.desc": { pt: "Da descoberta à recompra — cada etapa é desenhada como um sistema integrado.", en: "From discovery to repurchase — every stage is designed as an integrated system." },
  "diff.s3.label": { pt: "Métricas de Caixa", en: "Cash Metrics" },
  "diff.s3.desc": { pt: "Medimos o que importa: custo de aquisição real, LTV, e velocidade de conversão.", en: "We measure what matters: real acquisition cost, LTV, and conversion speed." },
  "diff.s4.label": { pt: "Alavancas Estratégicas", en: "Strategic Levers" },
  "diff.s4.desc": { pt: "Implementamos as 2-3 mudanças que geram 80% do resultado — sem dispersão.", en: "We implement the 2-3 changes that generate 80% of the result — without dispersion." },

  // Protocol
  "proto.label": { pt: "P-005 // Protocolo de Execução", en: "P-005 // Execution Protocol" },
  "proto.title1": { pt: "Três fases.", en: "Three phases." },
  "proto.title2": { pt: "Resultados mensuráveis.", en: "Measurable results." },
  "proto.sub": {
    pt: "Cada fase foi desenhada para gerar impacto progressivo no seu caixa. Sem promessas vagas — com métricas claras em cada etapa.",
    en: "Each phase was designed to generate progressive impact on your cash. No vague promises — with clear metrics at every stage.",
  },
  "proto.1.code": { pt: "FASE 01", en: "PHASE 01" },
  "proto.1.title": { pt: "Diagnóstico Cirúrgico", en: "Surgical Diagnosis" },
  "proto.1.sub": { pt: "Raio-X completo da sua jornada de compra", en: "Complete X-ray of your buying journey" },
  "proto.1.desc": {
    pt: "Mapeamos cada ponto de contacto entre o seu potencial cliente e a sua empresa. Identificamos onde o dinheiro está a escapar — desde o primeiro clique até ao pós-venda. Sem achismos, com dados.",
    en: "We map every touchpoint between your potential client and your company. We identify where money is leaking — from the first click to post-sale. No guesswork, with data.",
  },
  "proto.1.d1": { pt: "Auditoria completa do funil de vendas", en: "Complete sales funnel audit" },
  "proto.1.d2": { pt: "Mapeamento de pontos de fuga", en: "Leak point mapping" },
  "proto.1.d3": { pt: "Análise de métricas de conversão por etapa", en: "Stage-by-stage conversion metrics analysis" },
  "proto.1.d4": { pt: "Identificação das 3 maiores alavancas de lucro", en: "Identification of the 3 biggest profit levers" },
  "proto.2.code": { pt: "FASE 02", en: "PHASE 02" },
  "proto.2.title": { pt: "Arquitetura de Solução", en: "Solution Architecture" },
  "proto.2.sub": { pt: "Desenho do sistema que o seu caixa precisa", en: "Design of the system your cash needs" },
  "proto.2.desc": {
    pt: "Com base no diagnóstico, desenhamos a arquitetura completa da solução. Priorizamos as alavancas pelo impacto no caixa — não pela complexidade. O foco é gerar resultado no menor tempo possível.",
    en: "Based on the diagnosis, we design the complete solution architecture. We prioritize levers by cash impact — not complexity. The focus is generating results in the shortest time possible.",
  },
  "proto.2.d1": { pt: "Priorização por impacto financeiro", en: "Prioritization by financial impact" },
  "proto.2.d2": { pt: "Design de processos automatizados", en: "Automated process design" },
  "proto.2.d3": { pt: "Integração de IA onde gera escala real", en: "AI integration where it generates real scale" },
  "proto.2.d4": { pt: "Roadmap de implementação faseado", en: "Phased implementation roadmap" },
  "proto.3.code": { pt: "FASE 03", en: "PHASE 03" },
  "proto.3.title": { pt: "Implementação & Escala", en: "Implementation & Scale" },
  "proto.3.sub": { pt: "Execução com acompanhamento semanal", en: "Execution with weekly follow-up" },
  "proto.3.desc": {
    pt: "Não entregamos relatórios e desaparecemos. Implementamos lado a lado com a sua equipa, medimos os resultados semanalmente, e ajustamos em tempo real. O objetivo é um só: mais dinheiro no caixa.",
    en: "We don't deliver reports and disappear. We implement side by side with your team, measure results weekly, and adjust in real time. The goal is one: more money in the cash register.",
  },
  "proto.3.d1": { pt: "Implementação hands-on das alavancas", en: "Hands-on lever implementation" },
  "proto.3.d2": { pt: "Reuniões semanais de acompanhamento", en: "Weekly follow-up meetings" },
  "proto.3.d3": { pt: "Dashboards de performance em tempo real", en: "Real-time performance dashboards" },
  "proto.3.d4": { pt: "Otimização contínua baseada em dados", en: "Continuous data-driven optimization" },

  // Social Proof
  "social.label": { pt: "P-006 // Dados de Campo", en: "P-006 // Field Data" },
  "social.title1": { pt: "Números que", en: "Numbers that" },
  "social.title2": { pt: "não mentem.", en: "don't lie." },
  "social.sub": {
    pt: "Resultados reais de empresas que pararam de adivinhar e começaram a operar com precisão.",
    en: "Real results from companies that stopped guessing and started operating with precision.",
  },
  "social.m1": { pt: "Recuperados em receita perdida", en: "Recovered in lost revenue" },
  "social.m2": { pt: "Empresas diagnosticadas", en: "Companies diagnosed" },
  "social.m3": { pt: "Aumento médio na taxa de conversão", en: "Average conversion rate increase" },
  "social.m4": { pt: "Dias para primeiro resultado mensurável", en: "Days to first measurable result" },
  "social.t1": {
    pt: "Estávamos a gastar R$80k/mês em tráfego e não entendíamos por que o retorno não escalava. A Protocol 704 encontrou três gargalos que ninguém tinha identificado — em 60 dias, o CAC caiu 41%.",
    en: "We were spending $80k/month on traffic and couldn't understand why returns weren't scaling. Protocol 704 found three bottlenecks nobody had identified — in 60 days, CAC dropped 41%.",
  },
  "social.t2": {
    pt: "Achávamos que o problema era o marketing. Na verdade, era o processo comercial. A equipa da 704 redesenhou toda a jornada de compra e o nosso ticket médio subiu 28% sem mudar o produto.",
    en: "We thought the problem was marketing. In reality, it was the sales process. The 704 team redesigned the entire buying journey and our average ticket rose 28% without changing the product.",
  },
  "social.t3": {
    pt: "O diagnóstico foi brutal — no bom sentido. Mostraram-nos exatamente onde estávamos a perder dinheiro. A implementação foi rápida e os resultados apareceram na terceira semana.",
    en: "The diagnosis was brutal — in a good way. They showed us exactly where we were losing money. Implementation was fast and results appeared in the third week.",
  },

  // CTA
  "cta.label": { pt: "P-007 // Próximo Passo", en: "P-007 // Next Step" },
  "cta.title1": { pt: "Descubra quanto está a", en: "Discover how much you're" },
  "cta.title2": { pt: "deixar na mesa.", en: "leaving on the table." },
  "cta.desc": {
    pt: "Numa chamada de 30 minutos, vamos analisar a sua jornada de compra e identificar pelo menos 2 gargalos que estão a custar dinheiro ao seu negócio. Sem compromisso. Sem pitch de venda. Apenas diagnóstico.",
    en: "In a 30-minute call, we'll analyze your buying journey and identify at least 2 bottlenecks costing your business money. No commitment. No sales pitch. Just diagnosis.",
  },
  "cta.expect.1": { pt: "Mapeamento rápido dos seus pontos de fuga", en: "Quick mapping of your leak points" },
  "cta.expect.2": { pt: "Identificação das alavancas de maior impacto", en: "Identification of highest-impact levers" },
  "cta.expect.3": { pt: "Estimativa do valor que está a perder mensalmente", en: "Estimate of the value you're losing monthly" },
  "cta.expect.4": { pt: "Plano de ação prioritário (mesmo que não trabalhe connosco)", en: "Priority action plan (even if you don't work with us)" },
  "cta.trust": {
    pt: "Vagas limitadas — aceitamos apenas empresas com faturação superior a R$50k/mês",
    en: "Limited spots — we only accept companies with revenue above $50k/month",
  },
  "cta.form.title": { pt: "Agendar Diagnóstico Gratuito", en: "Book Free Diagnosis" },
  "cta.form.sub": { pt: "30 minutos • Sem compromisso", en: "30 minutes • No commitment" },
  "cta.form.name": { pt: "Nome", en: "Name" },
  "cta.form.name.ph": { pt: "O seu nome", en: "Your name" },
  "cta.form.email": { pt: "Email", en: "Email" },
  "cta.form.company": { pt: "Empresa", en: "Company" },
  "cta.form.company.ph": { pt: "Nome da empresa", en: "Company name" },
  "cta.form.revenue": { pt: "Faturação Mensal", en: "Monthly Revenue" },
  "cta.form.select": { pt: "Selecione", en: "Select" },
  "cta.form.challenge": { pt: "Maior desafio atual", en: "Biggest current challenge" },
  "cta.form.challenge.ph": { pt: "Descreva brevemente o seu maior desafio de vendas", en: "Briefly describe your biggest sales challenge" },
  "cta.submit": { pt: "Agendar a Minha Chamada de Diagnóstico", en: "Book My Diagnosis Call" },
  "cta.privacy": { pt: "Os seus dados estão seguros. Sem spam. Sem partilha com terceiros.", en: "Your data is secure. No spam. No third-party sharing." },
  "cta.success.title": { pt: "Pedido Recebido", en: "Request Received" },
  "cta.success.desc": {
    pt: "A nossa equipa vai analisar o seu perfil e entrar em contacto nas próximas 24 horas para agendar a sua chamada de diagnóstico.",
    en: "Our team will analyze your profile and get in touch within 24 hours to schedule your diagnosis call.",
  },

  // Footer
  "footer.desc": {
    pt: "O fim do roubo invisível no seu caixa. Identificamos e resolvemos os gargalos da sua jornada de compra.",
    en: "The end of invisible theft in your cash register. We identify and solve the bottlenecks in your buying journey.",
  },
  "footer.nav": { pt: "Navegação", en: "Navigation" },
  "footer.contact": { pt: "Contacto", en: "Contact" },
  "cta.note": { pt: "Vagas limitadas — aceitamos apenas empresas com faturação superior a R$50k/mês", en: "Limited spots — we only accept companies with revenue above $50k/month" },
  "footer.copy": { pt: "© 2026 Protocol 704. Todos os direitos reservados.", en: "© 2026 Protocol 704. All rights reserved." },
  "footer.tag": { pt: "Gestão de Jornada de Compra // High Ticket", en: "Buying Journey Management // High Ticket" },
  "nav.proof": { pt: "Resultados", en: "Results" },
  "footer.rights": { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  "footer.tagline": { pt: "Gestão de Jornada de Compra // High Ticket", en: "Buying Journey Management // High Ticket" },
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");

  const t = (key: string): string => {
    return translations[key]?.[lang] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
