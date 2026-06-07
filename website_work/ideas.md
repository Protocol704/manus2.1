# Protocol 704 — Brainstorm de Design

## Contexto
- **Marca:** Protocol 704 — O fim do roubo invisível no seu caixa
- **Estética escolhida:** Preset C — "Brutalist Signal" (Precisão Bruta)
- **Público:** Empresários de serviços high ticket que perdem dinheiro em gargalos invisíveis na jornada de compra

---

<response>
## Ideia 1 — "War Room Intelligence"

<text>

### Design Movement
Inspirado no brutalismo informacional dos centros de comando militar e salas de controlo de missões espaciais. Cada pixel transmite urgência e precisão cirúrgica.

### Core Principles
1. **Densidade informacional controlada** — Cada secção é um painel de dados que revela uma verdade sobre o negócio do visitante
2. **Tensão visual calculada** — Contrastes extremos entre espaço vazio e blocos densos de conteúdo
3. **Hierarquia por escala** — Títulos massivos que funcionam como alertas, corpo de texto que funciona como briefing
4. **Materialidade digital** — Texturas de concreto e papel que dão peso físico ao digital

### Color Philosophy
- Paper `#E8E4DD` como base — evoca documentos classificados, relatórios internos
- Signal Red `#E63B2E` como acento — é o alarme, o ponto de atenção, o gargalo identificado
- Off-white `#F5F3EE` para áreas de respiro
- Black `#111111` para autoridade e peso tipográfico

### Layout Paradigm
Layout assimétrico com grid de 12 colunas quebrado intencionalmente. Secções que ocupam larguras diferentes criam ritmo visual. Hero com texto empurrado para o canto inferior esquerdo. Secções de prova social em formato de ticker/feed. Cards de features com layout staggered (não alinhados).

### Signature Elements
1. **Linhas de corte vermelhas** — Linhas horizontais finas em Signal Red que cortam as secções como marcas de edição num documento
2. **Números de protocolo** — Cada secção recebe um código (P-001, P-002...) como se fosse um documento técnico
3. **Cursor de terminal** — Elemento pulsante que aparece em momentos-chave

### Interaction Philosophy
Interações que transmitem precisão mecânica. Hovers que revelam dados ocultos. Scroll que "destranca" informação como se estivesse a aceder a ficheiros classificados.

### Animation
- Entradas com clip-path reveal (de baixo para cima, como papel a ser puxado)
- Texto que aparece caractere a caractere em secções-chave (typewriter)
- Parallax subtil nas texturas de fundo (máximo 15% de deslocamento)
- Transições com easing `power3.out` — nunca bounce, nunca elastic

### Typography System
- **Headings:** Space Grotesk 700 — tracking -0.03em, uppercase em labels
- **Drama:** DM Serif Display Italic — para frases de impacto e manifestos
- **Data/Labels:** Space Mono 400 — para números, códigos, labels técnicas
- **Body:** Space Grotesk 400 — 1.6 line-height, max-width 65ch

</text>
<probability>0.08</probability>
</response>

---

<response>
## Ideia 2 — "The Audit Dossier"

<text>

### Design Movement
Inspirado em relatórios forenses e documentos de auditoria financeira. A página inteira é um dossiê que expõe os problemas e apresenta o protocolo de resolução.

### Core Principles
1. **Narrativa documental** — Cada scroll revela uma nova página do dossiê
2. **Evidência visual** — Gráficos, números e métricas são protagonistas, não decoração
3. **Redação cirúrgica** — Zero floreado, cada palavra tem peso
4. **Contraste como arma** — Vermelho só aparece onde há problema ou solução

### Color Philosophy
- Paper `#E8E4DD` domina — é o papel do relatório
- Signal Red `#E63B2E` marca os pontos críticos — gargalos, CTAs, números de impacto
- Black `#111111` para o texto principal — autoridade absoluta
- Off-white `#F5F3EE` para separadores e áreas de descanso visual

### Layout Paradigm
Layout vertical com secções de largura total alternando com blocos de conteúdo em coluna estreita (max-width 720px). Cria ritmo de "zoom in / zoom out". Hero ocupa 100vh com texto no terço inferior. Secções de dados usam layout de duas colunas assimétricas (40/60).

### Signature Elements
1. **Marcadores de margem** — Anotações laterais em Space Mono que contextualizam cada secção
2. **Barras de progresso** — Indicadores visuais que mostram "quanto está a perder" vs "quanto pode ganhar"
3. **Selos de validação** — Elementos circulares com bordas que marcam provas sociais

### Interaction Philosophy
Scroll-driven storytelling. Cada secção é uma "página" do dossiê que se revela. Elementos que entram com gravidade — de cima para baixo, como documentos a cair numa mesa.

### Animation
- ScrollTrigger para revelar secções como páginas a virar
- Números que contam de 0 ao valor final (countUp) quando entram no viewport
- Cards que empilham com efeito de profundidade (scale + blur)
- Cursor animado SVG na secção de agendamento

### Typography System
- **Headings:** Space Grotesk 700 — tamanhos dramáticos (clamp 3rem-6rem)
- **Drama:** DM Serif Display Italic — para citações e frases de manifesto
- **Data:** Space Mono 400 — para métricas, percentagens, labels
- **Body:** Space Grotesk 400 — 18px base, 1.7 line-height

</text>
<probability>0.06</probability>
</response>

---

<response>
## Ideia 3 — "Signal / Noise"

<text>

### Design Movement
Inspirado na estética de interfaces de radar e sistemas de deteção de sinais. A metáfora central: o marketing convencional é ruído — a Protocol 704 é o sinal.

### Core Principles
1. **Separação sinal/ruído** — Visualmente distinguir o que funciona do que não funciona
2. **Precisão instrumental** — Cada elemento tem uma função, como num painel de instrumentos
3. **Revelação progressiva** — Informação que se "sintoniza" à medida que o utilizador avança
4. **Peso tipográfico como hierarquia** — Sem cores desnecessárias, a escala faz o trabalho

### Color Philosophy
- Paper `#E8E4DD` como fundo — neutro, não compete com o conteúdo
- Signal Red `#E63B2E` é literalmente o "sinal" — aparece apenas nos momentos de máximo impacto
- Black `#111111` para blocos de conteúdo denso e secções de contraste
- Off-white `#F5F3EE` para transições suaves entre secções

### Layout Paradigm
Grid modular com blocos que se reorganizam como painéis de um dashboard. Hero com split diagonal — metade escura (problema), metade clara (solução). Secções alternam entre fundo claro e escuro para criar ritmo binário (sinal/ruído).

### Signature Elements
1. **Indicador de frequência** — Uma linha horizontal animada que "pulsa" entre secções
2. **Grid de pontos** — Pattern de dots subtil que aparece como textura de fundo em secções-chave
3. **Tags de status** — Pequenos badges com "ATIVO", "DETECTADO", "RESOLVIDO" que acompanham features

### Interaction Philosophy
Elementos que "entram em foco" como se estivessem a ser sintonizados. Hover states que revelam camadas de informação oculta. Scroll que funciona como um dial de rádio — cada posição revela um novo canal.

### Animation
- Entradas com opacity + slight blur (como sinal a ficar nítido)
- Linhas que se desenham no scroll (SVG path animation)
- Pulsação subtil em elementos de CTA (como um beacon)
- Stagger de 0.08s em listas e cards

### Typography System
- **Headings:** Space Grotesk 700 — tracking -0.02em
- **Drama:** DM Serif Display Italic — reservado para 2-3 momentos máximos
- **Data:** Space Mono 400 — para tudo que é técnico/numérico
- **Body:** Space Grotesk 400 — 17px, 1.65 line-height

</text>
<probability>0.07</probability>
</response>

---

## Decisão Final

**Escolha: Ideia 1 — "War Room Intelligence"**

A abordagem War Room Intelligence é a mais alinhada com o posicionamento da Protocol 704 como uma operação de precisão que identifica e elimina gargalos invisíveis. A metáfora do centro de comando transmite autoridade, urgência e competência técnica — exatamente o que um empresário de high ticket precisa sentir antes de agendar uma chamada de diagnóstico.
