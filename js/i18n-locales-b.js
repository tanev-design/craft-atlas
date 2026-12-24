/* ==========================================================================
   CRAFT ATLAS — LOCALES B (PT, NL, PL, TR)
   Complete native translations for UI, Showcase, Stories, Cheat Sheet,
   Prompt Fork, 9 Labs, 16 Launch Gates, 6 FAQs, Search Matrix,
   30 Prompt Metadata (title + why), and 7 Roadmap Phases.
   ========================================================================== */

(function () {
  window.CRAFT_I18N = window.CRAFT_I18N || {};
  Object.assign(window.CRAFT_I18N, {
    pt: {
      /* Navigation & Common */
      skipLink: "Ir para o conteúdo",
      navAtlas: "Plinta",
      navGodMode: "Guia God-Mode",
      navTools: "Ferramentas (47)",
      navArticles: "Artigos",
      navHistory: "História",
      catArtSketch: "Arte e Esboços",
      catArch: "Arquitetura e História",
      catBackend: "Backend e Sistemas",
      catDevops: "Segurança, Git e DevOps",
      catAiEng: "IA Eng e Sênior",
      eli5Tag: "PENSE NISSO COMO:",
      lvlLabel: "NÍVEL:",
      lvlAll: "Todos os níveis",
      lvlNewbie: "Iniciante",
      lvlJunior: "Júnior",
      lvlSenior: "Sênior",
      navLabs: "Laboratórios",
      navAiPrompts: "Prompts de IA",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Glossário (660)",
      navRoadmap: "Roteiro",
      themeTitle: "Alternar tema claro / escuro",
      chooseLangLabel: "Escolher idioma",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NOVO",
      heroPill: "30 prompts passo a passo para sites de produção ->",
      heroTitle: "O atlas visual de ofício para web designers com IA",
      heroLead: "Domine 660 termos reais de design gráfico, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, segurança Supabase/Stripe e SEO/AIO/GEO sem escrever código manualmente.",
      heroCopyPill: "$ Copiar especificação mestre de 1 linha",
      ctaLabs: "Abrir 9 laboratórios",
      ctaPrompts: "30 prompts de produção",
      ctaRoadmap: "Plano passo a passo",
      ctaGlossary: "Voltar ao glossário (660)",
      copiedShort: "Copiado!",

      /* Hero Showcase */
      scTabTokens: "Tokens 60-30-10",
      scTabChecks: "Autoverificação",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRONTO PARA PRODUÇÃO",
      scTokTitle: "Papel mineral + profundidade concêntrica",
      scTokDesc: "Uma base disciplinada de 60% de tela calma, 30% de superfícies elevadas e 10% de destaque cobalto luminoso confere autoridade serena nos modos claro e escuro.",
      sw60: "60% Base",
      sw30: "30% Superfície",
      sw10: "10%",
      scKpiContrast: "Contraste",
      scKpiRadii: "Raios",
      scKpiConcentric: "Concêntricos",
      scKpiTheme: "Tema",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Verifique cada tela antes de publicar",
      scChkDesc: "Uma boa direção de IA não para no desktop 1440px. Inspecione tablet 768px, celular 390px, área de toque, anéis de foco e persistência do tema ao voltar/avançar.",
      scChk1Desc: "0px de rolagem horizontal em todas as seções",
      scChk2Desc: "Todos os botões e links >= 44x44px",
      scChk3Desc: "Zero piscada ao recarregar ou usar o botão Voltar",
      scVitTitle: "Velocidade abaixo de 2s e zero salto de layout",
      scVitDesc: "Faça preload dos subconjuntos WOFF2 críticos, defina fetchpriority=\"high\" na mídia LCP principal, trave width/height nas imagens e anime apenas propriedades da GPU.",
      scVitClsNote: "Zero deslocamento",
      scGeoTitle: "Ranqueie no Google e conquiste citações em IA",
      scGeoDesc: "Combine resumos Answer-First de 40-60 palavras sob H2s descritivos com tabelas semânticas, entidades JSON-LD @graph conectadas, regras de rastreadores e /llms.txt.",
      scGeoSchema: "Esquema",
      scGeoConnected: "Conectado",
      scGeoBots: "Bots GEO",
      scGeoOpen: "Abertos",
      scGeoIndex: "Índice",
      scGeoAiReady: "Pronto para IA",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regra de leitura do corpo",
      cheat1Rule: "Texto mínimo de 16px, altura de linha 1.55-1.65 e máximo de 65 caracteres por linha.",
      cheat2Label: "Piso de contraste WCAG",
      cheat2Rule: "Texto normal atinge 4.5:1 de contraste; títulos grandes e ícones atingem 3:1.",
      cheat3Label: "Alvo tátil de Fitts",
      cheat3Rule: "Cada botão de toque, chip e link de navegação tem ao menos 44px de altura no celular.",
      cheat4Label: "Movimento Ease-Out na GPU",
      cheat4Rule: "Anime apenas transform e opacity com ease-out; proíba saltos de layout.",
      cheat5Label: "Padrão de velocidade real",
      cheat5Rule: "Hero carrega rápido (LCP), zero salto (CLS 0) e clique instantâneo (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Veja a distância entre saída genérica de IA e acabamento de produção",
      storiesSub: "Clique nos interruptores interativos de cada cartão para ver como a disciplina de engenharia transforma visual, velocidade e conversão.",
      story1Title: "Detecte falhas ocultas de visual e tema antes dos usuários",
      story1Desc: "Gerações brutas de IA costumam deixar clarões brancos na troca de página, estouros sutis em 390px, imagens principais com lazy load e contraste fraco. Alterne abaixo entre a Rodada 1 e o ajuste de produção.",
      storyAuditHead: "Verificações de navegador e tema",
      storyAuditBtnFix: "Executar correção de produção ->",
      storyAuditBtnRaw: "Mostrar problemas da Rodada 1",
      storyAuditR1: "Rodada 1 (Saída bruta de IA)",
      storyAuditR2: "Rodada 2 (Corrigido)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Velocidade e hierarquia visual multiplicam conversões reais",
      story2Desc: "Cada segundo reduzido no Largest Contentful Paint e cada salto de layout eliminado aumentam a retenção móvel. Compare um modelo pesado genérico com uma build enxuta de produção.",
      storyPerfBtnUnopt: "Comparar modelo não otimizado",
      storyPerfBtnOpt: "Aplicar otimização de produção ->",
      storyPerfHead: "Telemetria de produção",
      storyPerfSub: "Dados móveis de 7 dias",
      kpiLcpSpeed: "Velocidade LCP",
      kpiClsShift: "Deslocamento CLS",
      kpiConversion: "Conversão",
      dayMon: "Seg", dayTue: "Ter", dayWed: "Qua", dayThu: "Qui", dayFri: "Sex", daySat: "Sáb", daySun: "Dom",

      /* Prompt Fork Comparison */
      promptsTitle: "O mesmo modelo de IA. Um produto completamente diferente.",
      promptsSub: "Vocabulário técnico preciso e instruções claras passo a passo eliminam modelos amadores já na primeira geração.",
      forkSharedLabel: "OBJETIVO COMUM",
      forkSharedGoal: "Construir um site rápido e de alta conversão para SaaS ou estúdio, marcante no desktop e em 390px no celular, com modo escuro impecável e ranqueamento no Google e em buscas por IA.",
      forkBadPill: "Prompt vago de 1 linha",
      forkBadQuote: "\"Crie um site moderno e legal com animações, modo escuro e SEO.\"",
      forkBad1: "Gradiente roxo-índigo padrão atrás de texto genérico centralizado",
      forkBad2: "3 caixas de ícones idênticas com jargões vazios",
      forkBad3: "Clarão branco ao navegar entre páginas no modo escuro",
      forkBad4: "Estouro horizontal em 390px + imagens de 4MB sem otimização",
      forkBad5: "Falta de Schema JSON-LD, cartões OG e cabeçalhos CSP",
      forkWinPill: "Prompt passo a passo de produção",
      forkWinQuote: "\"Passo 1: tokens 60-30-10 + script zero-FOUC no head. Passo 2: Hero atmosférico + clamp(). Passo 3: 390px e alvos de 44px. Passo 4: LCP < 1.8s, WCAG AA, JSON-LD @graph e cabeçalhos CSP.\"",
      forkWin1: "Hierarquia de superfícies em papel mineral ou obsidiana de galeria",
      forkWin2: "Enquadramento concêntrico, granulação sutil e resposta tátil a 60fps",
      forkWin3: "Tema zero-FOUC + persistência no cache Voltar/Avançar",
      forkWin4: "LCP de 1.1s, CLS 0.00 e contraste WCAG 2.2 AA verificado",
      forkWin5: "SEO/AIO/GEO completos + cabeçalhos de segurança Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Todos (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Design Gráfico",
      catWeb: "Web & Movimento",
      catUiux: "UI / UX & CRO",
      catSeo: "SEO Técnico",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Produção & Segurança",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografia, kerning, CMYK/RGB/Pantone, sangria de impressão, vetor vs. raster, granulação e enquadramento óptico.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, animações ligadas à rolagem, View Transitions e Zero-FOUC.",
      descUiux: "Psicologia da Gestalt, leis de Fitts e Hick, WCAG 2.2 AA, UI otimista, skeletons de carregamento e formulários de alta conversão.",
      descSeo: "Higiene de rastreamento/indexação, intenção de busca, clusters de tópicos, Schema JSON-LD @graph conectado e Core Web Vitals.",
      descAiSearch: "AI Overviews, citações no ChatGPT e Perplexity, acesso do OAI-SearchBot, consistência de entidade, llms.txt e SXO.",
      descAiWork: "Cabeçalhos de segurança CSP e HSTS, cache Brotli/Edge CDN, DNS Vercel/Cloudflare, analytics com RGPD/LGPD e entrega.",

      /* 9 Visual Labs */
      labsTitle: "9 laboratórios visuais interativos",
      labsSub: "Cada diagrama segue com rigor matemático as especificações de web e impressão. Arraste controles e troque predefinições para sentir o ofício na prática.",
      tab1: "Tipografia e Impressão",
      tab2: "Box Model e Grid",
      tab3: "60-30-10 e WCAG",
      tab4: "Gestalt e Tokens",
      tab5: "Busca e CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Curvas de Movimento",
      tab8: "Hierarquia e CRO",
      tab9: "Gerador OKLCH",
      lab1SampleHead: "Ofício e Ritmo Tipográfico",
      lab1SampleBody: "O comprimento ideal da linha de texto (Medida) fica entre 55 e 75 caracteres (ch), com entrelinha de 1.55 a 1.65. Títulos grandes ganham firmeza com tracking entre -0.02em e -0.04em.",
      lab1Size: "Tamanho do título",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Entrelinha (line-height)",
      lab1Measure: "Medida (largura da linha)",
      lab1Print1: "Mantenha logotipos e textos dentro da zona segura verde.",
      lab1Print2: "Estenda os fundos até a sangria externa de 3mm.",
      lab2Sizing: "box-sizing (comparar geometria exata)",
      lab2Width: "Largura declarada",
      lab2Padding: "Preenchimento (Padding)",
      lab2Border: "Borda (Border)",
      lab2Margin: "Margem (Margin)",
      lab3PreviewTitle: "Equilíbrio 60-30-10 e contraste WCAG ao vivo",
      lab3PreviewDesc: "Texto corrido (16px) exige contraste >= 4.5:1 (WCAG AA). Reserve a cor de destaque apenas para CTAs principais.",
      lab3Cta: "CTA de destaque 10%",
      lab3Ratio: "TAXA DE CONTRASTE",
      lab3Presets: "Paletas prontas 60-30-10",
      lab3Preset1: "Cobalto Mineral",
      lab3Preset2: "Obsidiana Escura",
      lab3Preset3: "Botânico",
      lab3Preset4: "Coral de Sinal",
      lab3Ink: "HEX do Texto / Tinta",
      lab3Bg: "HEX do Fundo",
      lab4Prox: "Proximidade",
      lab4ProxD: "Apenas o espaçamento já agrupa itens com clareza, sem cercar tudo com caixas pesadas.",
      lab4Sim: "Semelhança",
      lab4SimD: "Cores e formas iguais sinalizam imediatamente função ou estado compartilhado.",
      lab4Clos: "Fechamento (Kanizsa)",
      lab4ClosD: "O cérebro percebe uma forma completa mesmo quando nenhuma borda contínua é desenhada.",
      lab4Cont: "Continuidade",
      lab4ContD: "O olhar acompanha naturalmente linhas fluidas por todo o layout e gráficos.",
      lab4Fig: "Figura / Fundo",
      lab4FigD: "Separação tonal forte destaca diálogos e cartões principais com nitidez.",
      lab4Com: "Região Comum",
      lab4ComD: "Um tom de fundo sutil agrupa elementos mais rápido do que bordas grossas.",
      lab4Tokens: "Cascata de Design Tokens em 3 camadas",
      lab4Fitts: "Lei de Fitts (alvo de toque)",
      lab5Info: "Consulta informacional",
      lab5Comm: "Comparação comercial",
      lab5Trans: "Local / Compra imediata",
      lab5SeoH: "Ranqueamento orgânico",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Citações em LLMs",
      lab5CeoH: "UX e conversão",
      lab5CwvTitle: "Core Web Vitals (limites exatos)",
      lab5Lcp: "LCP (Carregamento)",
      lab5Inp: "INP (Interatividade)",
      lab5Cls: "CLS (Estabilidade visual)",
      lab6Title: "Flexbox 1D vs. CSS Grid 2D",
      lab6Desc: "Use Flexbox para barras em 1 eixo e fileiras de botões; use CSS Grid para layouts Bento em 2D e arquitetura da página.",
      lab6Between: "Flex: Distribuído",
      lab6Wrap: "Flex: Quebra",
      lab6Bento: "Grid: Bento 7/5",
      lab6Col3: "Grid: 3 Colunas",
      lab6Gap: "Espaçamento (Gap)",
      lab7Linear: "Linear (robótico: evite na UI)",
      lab7EaseIn: "Ease-In (parece lento ao clicar)",
      lab7EaseOut: "Ease-Out (padrão nítido de UI)",
      lab7Spring: "Mola tátil com leve retorno",
      lab7Title: "Sinta por que Ease-Out vence em toda UI",
      lab7Desc: "Os 4 marcadores chegam ao fim no mesmo milissegundo, mas Ease-Out parece instantâneo porque reage já no quadro 1.",
      lab7Dur: "Duração da transição",
      lab7Btn: "Iniciar corrida (comparar curvas)",
      lab8BeforeBtn: "Antes: poluição de pesos iguais",
      lab8AfterBtn: "Depois: hierarquia Von Restorff",
      lab8Sub: "Texto e preços idênticos: apenas a hierarquia visual muda.",
      lab8Rec: "Recomendado",
      lab8NoteBefore: "ANTES: pesos iguais, bordas competindo e zero ponto focal: visitantes hesitam (Lei de Hick) e saem.",
      lab8NoteAfter: "DEPOIS: contraste de escala nítido, nível focal Von Restorff, contenção de destaque 60-30-10 e resultados escaneáveis.",
      lab9Title: "Gerador OKLCH de tokens Claro e Escuro",
      lab9Desc: "Deslize um único ângulo Hue para gerar tokens CSS perceptualmente equilibrados para papel claro, obsidiana escura e cor de destaque.",
      lab9Hue: "Ângulo Hue da marca (0-360°)",
      lab9Chroma: "Croma do destaque (vivacidade)",
      lab9Copy: "Copiar tokens CSS Claro e Escuro",
      lab9Copied: "Tokens CSS copiados!",

      /* Launch Gate */
      gateTitle: "Launch Gate interativo de produção",
      gateSub: "Marque cada critério de engenharia que seu site já cumpre. Depois copie um prompt de IA passo a passo gerado automaticamente para corrigir APENAS as lacunas restantes.",
      gateScoreLabel: "PONTUAÇÃO DE LANÇAMENTO",
      gateCopyFix: "Copiar prompt de correção para itens pendentes",
      gateReset: "Limpar checklist",
      gateReadyAll: "16/16 Pronto para publicar!",
      gateCopiedPrefix: "Prompt de correção copiado!",
      gateRemainingTpl: "{done}/{total} aprovados · faltam {left}",
      gateTrackVisual: "Visual e Tema",
      gateTrackSpeed: "Velocidade e Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Segurança e Publicação",

      /* Prompts Studio */
      bpTitle: "30 prompts de sites prontos para produção",
      bpSub: "Prompts claros em 5 passos pensados para sites marcantes, Next.js + Tailwind v4, GSAP gratuito + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO e cabeçalhos de segurança.",
      bpViewAll: "Abrir Prompt Studio (Todos os 30 + Personalizador ao vivo)",
      promptsPageTitle: "30 prompts de IA para sites em produção",
      promptsPageLead: "Preencha os dados do seu projeto uma vez abaixo e todos os 30 roteiros são atualizados ao vivo. Cobre builds marcantes, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO e Playwright CI.",
      promptsSearchPh: "Buscar etapas: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nome",
      varNicheLabel: "[NICHE] Setor",
      varAudienceLabel: "[AUDIENCE] Público",
      varMoodLabel: "[MOOD] Tom visual",
      varProjectPh: "ex.: Atelier Solis",
      varNichePh: "ex.: estúdio boutique de arquitetura",
      varAudiencePh: "ex.: proprietários e fundadores",
      varMoodPh: "ex.: papel mineral arquitetônico + cobalto",
      pCatAll: "Todos (30)",
      pCatBuild: "01. Construção Marcante",
      pCatCraft: "02. Interação e Movimento",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Velocidade e Vitals",
      pCatUx: "05. Mobile e WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Produção e Publicação",
      promptLangNote: "Prompt em inglês (otimizado para IA)",
      copyBtn: "Copiar prompt",
      copiedBtn: "Copiado!",
      emptyPrompts: "Nenhum modelo de prompt correspondeu a",

      /* Gallery */
      gal1Title: "Ofício gráfico e sistemas de cor",
      gal1Sub: "CMYK, Pantone, sangria, hierarquia óptica",
      gal2Title: "Sistemas de UI e acabamento interativo",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Espaço, grids e velocidade",
      gal3Sub: "Subgrid, movimento a 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Matriz moderna de busca: SEO, AIO, GEO, CEO e SXO",
      matrixSub: "Diferenças exatas entre as disciplinas de busca e conversão e o que você otimiza em sites reais.",
      thAcronym: "Sigla",
      thFullName: "Nome completo",
      thSurface: "Superfície",
      thOptimize: "O que você otimiza",
      thKpi: "KPI principal",
      mxSeoOpt: "Higiene de rastreamento/indexação, Core Web Vitals, hierarquia On-Page, Schema JSON-LD, clusters de tópicos e backlinks.",
      mxSeoKpi: "Posições, cliques, CTR",
      mxAioOpt: "Resumos Answer-First de 40 a 60 palavras logo abaixo dos H2, listas HTML limpas e provas de E-E-A-T.",
      mxAioKpi: "Citações em AI Overviews",
      mxGeoOpt: "Métricas verificáveis, tabelas comparativas HTML, Entity Schema (sameAs), bots de busca de IA e /llms.txt.",
      mxGeoKpi: "Participação em citações de LLMs",
      mxCeoOpt: "Publicação especializada sistemática (Pillar + Cluster + ferramentas interativas) alimentando SEO e GEO.",
      mxCeoKpi: "Autoridade temática",
      mxSxoOpt: "Carregamento abaixo de 1.8s, UI móvel nítida, formulários sem atrito e hierarquia visual clara.",
      mxSxoKpi: "Taxa de conversão (%)",

      /* Encyclopedia */
      glossaryTitle: "Enciclopédia completa: 660 termos de ofício e stack",
      glossarySub: "Pesquise 660 conceitos reais em design gráfico, Next.js App Router, GSAP, Tailwind v4, Three.js, design systems de Big Techs, Supabase RLS, Stripe e SEO/AIO/GEO.",
      searchPlaceholder: "Buscar 660 termos: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "DOMINADOS",
      loadMore: "Carregar mais termos",
      showAll: "Mostrar todos os 660",
      practiceTag: "NA PRÁTICA / IA:",
      emptyTerms: "Nenhum termo correspondente encontrado para",

      /* FAQs */
      faqTitle: "Perguntas frequentes",
      faq1Q: "Preciso saber programar para usar o Plinta?",
      faq1A: "Não. Cada termo, laboratório visual e prompt de 5 passos foi escrito para designers modernos que orientam ferramentas de IA (Antigravity, Claude, Cursor, Lovable, Bolt) para publicar sites profissionais sem codar manualmente.",
      faq2Q: "O Plinta é 100% gratuito e de código aberto?",
      faq2A: "Sim. Publicado sob licença MIT, sem paywalls, sem login e sem necessidade de chaves de API. Tudo o que se ensina em cursos caros está documentado abertamente aqui.",
      faq3Q: "Por que os prompts de IA continuam em inglês?",
      faq3A: "Mesmo navegando na interface em qualquer um dos 14 idiomas, manter os modelos de prompt em inglês técnico preciso garante que os modelos de IA sigam especificações de CSS, WCAG, SEO e segurança com máxima exatidão.",
      faq4Q: "Como uso o personalizador do Prompt Studio?",
      faq4A: "Abra a página Prompts de IA, preencha Nome do Projeto, Setor, Público-Alvo e Tom Visual uma única vez e todos os 30 roteiros são atualizados ao vivo para copiar e colar em 1 clique.",
      faq5Q: "O Launch Gate salva meu progresso?",
      faq5A: "Sim. Sua checklist, termos dominados, tarefas do roteiro, escolha de tema e idioma ficam salvos localmente no navegador via localStorage, sem nenhum rastreamento de conta.",
      faq6Q: "Posso usar esses prompts com React, Next.js ou HTML puro?",
      faq6A: "Sim. Cada etapa foca nos fundamentos universais de engenharia web: tokens, layout concêntrico, Core Web Vitals, acessibilidade, Schema conectado e cabeçalhos de segurança HTTP em qualquer stack.",

      /* Resources & Footer */
      resourcesTitle: "36 documentações oficiais, design systems e padrões abertos",
      resourcesSub: "Documentação primária de Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare e W3C.",
      supportTitle: "Crie e publique sites melhores gratuitamente",
      supportDesc: "Educação visual aberta sobre ofício web para designers modernos com IA. Explore os 30 prompts de produção, acompanhe o roteiro de 7 fases ou dê uma estrela no GitHub.",
      btnGithubRepo: "Repositório no GitHub",
      footerResources: "Recursos",
      footerProject: "Projeto",
      footerFaq: "Perguntas Frequentes",
      footerTag: "Referência visual aberta em 14 idiomas para web designers modernos com IA",
      footerLegal: "Licença MIT · Zero rastreamento · Zero paywalls",

      /* Roadmap & 404 */
      roadmapTitle: "Currículo de domínio passo a passo em 7 fases",
      roadmapLead: "Siga a sequência exata criada para designers modernos com IA entregarem projetos completos em produção sem programação manual.",
      progressPlan: "PROGRESSO DO CURRÍCULO",
      errTitle: "HTTP 404: Página fora da grade",
      errDesc: "Este endereço não existe. Uma arquitetura de produção limpa retorna status 404 real com paridade imediata de tema e caminhos claros de volta ao site.",
      errBack: "Voltar ao Plinta",

      nonBgNotice: "Interface, laboratórios visuais, Launch Gate, perguntas frequentes, títulos/explicações dos prompts e resumo do roteiro estão em português. Os modelos técnicos dos prompts e as definições detalhadas dos 660 termos permanecem em inglês internacional padrão para máxima precisão com ferramentas de IA.",

      auditBefore: [
        { k: "theme-fouc", d: "Clarão branco ao trocar de página no modo escuro", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Barra de rolagem horizontal (+28px) na largura de 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Imagem principal usa loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contraste de legenda suave é 3.2:1 (exige 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Sem configuração de cabeçalhos de segurança CSP ou HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Script inicial no head + sincronização bfcache ativos", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zero estouro em 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + preload WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Todos os textos e fundos escuros >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options e nosniff prontos", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Script Zero-FOUC claro/escuro no <head> + sincronização pageshow no bfcache",
        g2: "Tokens de cor 60-30-10 disciplinados e raios de borda concêntricos",
        g3: "Zero estouro horizontal em 390px e 320px + áreas de toque de 44px",
        g4: "Contraste WCAG 2.2 AA (>= 4.5:1) e anéis :focus-visible visíveis",
        g5: "Imagem LCP principal com fetchpriority='high' (nunca com lazy-load)",
        g6: "width/height explícitos nas imagens + fallbacks métricos de fonte (CLS 0)",
        g7: "Transições apenas na GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Fontes WOFF2 auto-hospedadas em subconjuntos + scripts JS com defer",
        g9: "<title> único, <meta description>, canonical e Open Graph 1200x630",
        g10: "Esquema JSON-LD @graph conectado (Organization + WebSite + FAQ)",
        g11: "Resumos Answer-First de 40-60w sob H2 + tabelas comparativas HTML semânticas",
        g12: "robots.txt (bots de busca de IA configurados), sitemap.xml e /llms.txt",
        g13: "Cabeçalhos HTTP de segurança (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Página 404 com identidade visual + formulário testado com honeypot antispam",
        g15: "Zero chaves de API/.env expostas e .gitignore limpo",
        g16: "HTTPS SSL verificado, analytics focado em privacidade e Search Console enviado"
      },

      prompts: {
        p01: {
          title: "Construção completa de site principal passo a passo (nível premiação)",
          why: "Um roteiro claro de 5 etapas que guia qualquer agente de IA de uma pasta vazia até um site coeso, com acabamento de galeria e zero clichês genéricos."
        },
        p02: {
          title: "Seção Hero atmosférica com pré-visualização ao vivo emoldurada",
          why: "Projeta uma primeira tela inesquecível combinando gradiente de horizonte texturizado, tipografia monumental equilibrada, barra flutuante e quadro interativo."
        },
        p03: {
          title: "Arquitetura de tema Claro e Escuro sem falhas (zero piscada ao navegar)",
          why: "Elimina definitivamente oscilações de tema na navegação entre páginas, no cache Voltar/Avançar (bfcache) e em diagramas SVG desalinhados."
        },
        p04: {
          title: "Rodapé monumental de assinatura com brilho atmosférico",
          why: "Transforma a base do site em uma faixa editorial icônica de fechamento com navegação clara, chamada de conversão e marca tipográfica em largura total."
        },
        p05: {
          title: "Seções alternadas cartão-dentro-de-cartão com visuais interativos",
          why: "Substitui blocos monótonos de texto por cartões divididos 50/50 com mini-interfaces interativas, alternadores ao vivo e molduras concêntricas."
        },
        p06: {
          title: "Microinterações táteis a 60fps e coreografia de rolagem na GPU",
          why: "Confere resposta física a botões, abas, popovers e revelações na rolagem estritamente na GPU, com suporte total a movimento reduzido."
        },
        p07: {
          title: "Módulo interativo de comparação Antes vs. Depois com prova visual",
          why: "Constrói um bloco comparativo cristalino (ramificando de um único desafio para saída Amadora vs. Polida) que convence clientes na hora."
        },
        p08: {
          title: "Playground ao vivo / microferramenta interativa sem cadastro",
          why: "Cria um widget interativo de resposta imediata (calculadora, configurador ou visualizador) que eleva o engajamento e gera links naturais."
        },
        p09: {
          title: "Reforma de Core Web Vitals: LCP < 1.8s, INP < 100ms e CLS 0.00",
          why: "Otimiza sistematicamente velocidade de carregamento, interatividade e estabilidade de layout para atingir 95-100 no Lighthouse Mobile."
        },
        p10: {
          title: "Pipeline de tipografia fluida e fontes WOFF2 auto-hospedadas",
          why: "Configura tipografia fluida nítida com fontes WOFF2 em subconjuntos locais, fallbacks com métricas casadas e ritmo de leitura confortável."
        },
        p11: {
          title: "Pipeline de mídia responsiva (AVIF/WebP, srcset e pôsteres de vídeo)",
          why: "Elimina arquivos de mídia pesados de vários megabytes usando entrega AVIF/WebP moderna, larguras srcset responsivas e pôsteres leves."
        },
        p12: {
          title: "Dieta de código de produção e limpeza de dependências",
          why: "Remove CSS não utilizado, pacotes pesados desnecessários e wrappers DOM redundantes para deixar o frontend leve, rápido e sustentável."
        },
        p13: {
          title: "Revisão de precisão para layout móvel em 390px e 320px",
          why: "Garante que cada seção, tabela, cabeçalho e modal pareça nativo em celulares de 390px e 320px com zero corte horizontal."
        },
        p14: {
          title: "Acessibilidade completa WCAG 2.2 AA e polimento de teclado",
          why: "Reforça contraste, navegação por teclado, estados ARIA, gerenciamento de foco e marcos semânticos para aprovação limpa em WCAG 2.2 AA."
        },
        p15: {
          title: "Textos de alta conversão e melhoria de funil sem atrito (CRO)",
          why: "Elimina jargões vazios de IA, afia a clareza da proposta de valor, organiza a hierarquia de CTAs e remove atritos dos formulários."
        },
        p16: {
          title: "Estados de borda completos: skeletons, vazio, erro e página 404",
          why: "Refina todos os estados reais de uso, incluindo skeletons de carregamento, buscas vazias, erros de formulário e rota 404 com marca própria."
        },
        p17: {
          title: "Configuração completa de SEO técnico, meta tags, Open Graph e sitemap",
          why: "Estrutura rastreabilidade técnica limpa, títulos e descrições únicos, canônicos, cartões sociais 1200x630, robots.txt e sitemaps XML."
        },
        p18: {
          title: "Arquitetura de Schema JSON-LD (@graph) com entidades conectadas",
          why: "Monta um único JSON-LD @graph limpo e interligado conectando sua marca, site, serviços/produtos e perguntas frequentes sem erros de validação."
        },
        p19: {
          title: "Arquitetura GEO e AIO para citações em mecanismos de busca por IA",
          why: "Estrutura títulos, resumos Answer-First, tabelas comparativas semânticas, permissões de rastreadores e /llms.txt para que IAs citem sua marca."
        },
        p20: {
          title: "Sistema multilíngue (i18n) limpo com troca instantânea",
          why: "Conecta um dicionário de interface multilíngue organizado com seletor de bandeiras, idioma persistido, atualização instantânea no DOM e zero sobras sem tradução."
        },
        p21: {
          title: "Cabeçalhos de segurança e regras de cache em produção (Vercel / Cloudflare)",
          why: "Gera configurações prontas de cabeçalhos HTTP de segurança e cache imutável na borda para Vercel, Cloudflare Pages ou Netlify."
        },
        p22: {
          title: "Formulário de contato e leads em produção (validação, antispam e envio)",
          why: "Conecta um formulário estático ou full-stack com validação acessível, proteção antispam por honeypot, entrega serverless e retorno claro ao usuário."
        },
        p23: {
          title: "Auditoria implacável pré-lançamento e rodada instantânea de correções",
          why: "Força a IA a abandonar elogios, inspecionar cada arquivo atrás de defeitos reais de produção, priorizar os bugs críticos e corrigi-los de uma vez."
        },
        p24: {
          title: "Deploy ao vivo, DNS de domínio próprio, analytics e entrega ao cliente",
          why: "Cria um manual seguro de lançamento cobrindo deploy Git -> Vercel/Cloudflare, DNS/SSL, analytics com privacidade e documentação para o cliente."
        },
        p25: {
          title: "Arquitetura de produção Next.js App Router + Tailwind CSS v4",
          why: "Segue a arquitetura oficial do Next.js 15/16 e Tailwind v4: RSC por padrão, folhas client mínimas, next/font, next/image, Metadata API e cartões next/og dinâmicos."
        },
        p26: {
          title: "Suíte gratuita GSAP (ScrollTrigger + SplitText + Flip) e coreografia Lenis",
          why: "Orquestra animações de nível de agência com ScrollTrigger, SplitText e Flip sincronizadas ao Lenis, garantindo gsap.context(), matchMedia() e movimento reduzido."
        },
        p27: {
          title: "Hero 3D com Three.js / React Three Fiber (Draco, KTX2 e zero vazamento de VRAM)",
          why: "Entrega um Hero 3D interativo leve e fluido com compressão Draco + KTX2, pixel ratio limitado, renderização sob demanda, dispose() completo e fallback em WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + Webhooks idempotentes do Stripe e envio via Resend",
          why: "Blinda autenticação SaaS full-stack, Row Level Security no Postgres, webhooks verificados e idempotentes do Stripe e e-mails transacionais autenticados."
        },
        p29: {
          title: "Polimento de ofício padrão Big Tech e comunidade sênior (C.R.A.P., grid 8px e bordas)",
          why: "Aplica padrões sêniores de Apple HIG, Stripe e Linear: espaçamento rigoroso de 4/8px, princípios C.R.A.P., sombras em camadas e testes extremos."
        },
        p30: {
          title: "Testes E2E com Playwright, regressão visual e pipeline CI/CD no GitHub Actions",
          why: "Configura testes automatizados ponta a ponta no Playwright, capturas de regressão visual em múltiplas telas e portão de qualidade no GitHub Actions."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Semanas 1 a 2",
          title: "Fundamentos de Ofício Visual e Design Gráfico",
          summary: "Antes de correr atrás de truques de software ou modismos, domine os cinco pilares permanentes: tipografia, hierarquia, sistemas de grid, cor e espaço negativo. Eles regem cartazes, identidades visuais, aplicativos móveis e sites."
        },
        "phase-2": {
          weeks: "Semanas 3 a 4",
          title: "Ofício de UI, Auto Layout, Componentes e Design Systems",
          summary: "Passe de imagens estáticas para engenharia sistemática de interfaces. Domine o grid espacial de 8px, design tokens, estados interativos de componentes e verificação de contraste WCAG."
        },
        "phase-3": {
          weeks: "Semanas 5 a 6",
          title: "Psicologia de UX, Arquitetura de Informação e Testes de Usabilidade",
          summary: "É isso que separa decoradores visuais de designers de produto de alto valor. Aprenda psicologia da decisão humana, fluxos sem atrito, auditorias heurísticas e testes reais de usabilidade."
        },
        "phase-4": {
          weeks: "Semanas 7 a 8",
          title: "Arquitetura Web, Fluência em HTML/CSS, Movimento e Performance",
          summary: "Mesmo que você atue apenas em design, dominar HTML semântico, CSS Box Model, Grid/Flexbox, tipografia fluida com clamp() e Core Web Vitals multiplica seu nível e valor de mercado."
        },
        "phase-5": {
          weeks: "Semanas 9 a 10",
          title: "Domínio Completo de SEO: Técnico, On-Page e Off-Page",
          summary: "Domine como os buscadores rastreiam, renderizam, indexam e ranqueiam páginas. Um site lindo sem visibilidade orgânica é um outdoor no meio do deserto."
        },
        "phase-6": {
          weeks: "Semanas 11 a 12",
          title: "AIO, GEO, CEO / SXO e Fluxo Sênior com Clientes",
          summary: "Una todas as habilidades na competência mais valiosa hoje: construir sites e motores de conteúdo que ranqueiam no Google, ganham citações no ChatGPT/Perplexity/Gemini e convertem visitantes em receita."
        },
        "phase-7": {
          weeks: "Semanas 13 a 14",
          title: "Web Designer Moderno com IA (Zero Código): do Briefing ao Lançamento",
          summary: "Tudo o que é preciso para entregar sozinho sites completos de nível de agência usando agentes de IA sem codar à mão: especificações DESIGN.md, fluxos MCP, Git, Vercel/Cloudflare, DNS, formulários, analytics com privacidade e entrega ao cliente."
        }
      }
    },

    nl: {
      /* Navigation & Common */
      skipLink: "Ga naar de inhoud",
      navAtlas: "Plinta",
      navGodMode: "God-Mode Gids",
      navTools: "Tools (47)",
      navArticles: "Artikelen",
      navHistory: "Geschiedenis",
      catArtSketch: "Kunst & Schetsen",
      catArch: "Architectuur & Historie",
      catBackend: "Backend & Systemen",
      catDevops: "Beveiliging, Git & DevOps",
      catAiEng: "AI Eng & Senior",
      eli5Tag: "ZIE HET ALS:",
      lvlLabel: "NIVEAU:",
      lvlAll: "Alle niveaus",
      lvlNewbie: "Beginner",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Visuele Labs",
      navAiPrompts: "AI-prompts",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Woordenlijst (660)",
      navRoadmap: "Stappenplan",
      themeTitle: "Wissel tussen donker / licht thema",
      chooseLangLabel: "Kies taal",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NIEUW",
      heroPill: "30 stapsgewijze productiewebsite-prompts ->",
      heroTitle: "De visuele vakatlas voor AI-webdesigners",
      heroLead: "Beheers 660 echte begrippen uit grafisch ontwerp, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, Supabase/Stripe-beveiliging en SEO/AIO/GEO zonder handmatig code te schrijven.",
      heroCopyPill: "$ Kopieer 1-regelige productiespecificatie",
      ctaLabs: "Open 9 visuele labs",
      ctaPrompts: "30 productieprompts",
      ctaRoadmap: "Stapsgewijs plan",
      ctaGlossary: "Terug naar woordenlijst (660)",
      copiedShort: "Gekopieerd!",

      /* Hero Showcase */
      scTabTokens: "60-30-10 Tokens",
      scTabChecks: "Zelfcontrole",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRODUCTIEKLAAR",
      scTokTitle: "Mineraal papier + concentrische diepte",
      scTokDesc: "Gedisciplineerde verhoudingen van 60% rustige basis, 30% verhoogde kaartvlakken en 10% helder kobaltaccent geven websites rustige autoriteit in zowel Licht als Donker.",
      sw60: "60% Basis",
      sw30: "30% Vlak",
      sw10: "10%",
      scKpiContrast: "Contrast",
      scKpiRadii: "Hoekstralen",
      scKpiConcentric: "Concentrisch",
      scKpiTheme: "Thema",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Controleer elk schermformaat voor livegang",
      scChkDesc: "Sterke AI-regie stopt niet bij desktop 1440px. Controleer tablet 768px, mobiel 390px, tikdoelen, focusringen en themabehoud bij Vorige/Volgende-navigatie.",
      scChk1Desc: "0px horizontaal scrollen in alle secties",
      scChk2Desc: "Alle knoppen en links >= 44x44px",
      scChk3Desc: "Geen flits bij herladen of de knop Vorige",
      scVitTitle: "Snelheid onder 2 seconden en geen layoutverschuiving",
      scVitDesc: "Preload kritieke WOFF2-subsets, zet fetchpriority=\"high\" op de LCP-hoofdmedia, leg width/height vast op afbeeldingen en animeer strikt GPU-compositor-eigenschappen.",
      scVitClsNote: "Nul verschuiving",
      scGeoTitle: "Scoor in Google en verdien AI-zoekcitaties",
      scGeoDesc: "Combineer Answer-First samenvattingen van 40-60 woorden onder duidelijke H2's met semantische vergelijkingstabellen, gekoppelde JSON-LD @graph-entiteiten, botregels en /llms.txt.",
      scGeoSchema: "Schema",
      scGeoConnected: "Gekoppeld",
      scGeoBots: "GEO-bots",
      scGeoOpen: "Open",
      scGeoIndex: "Index",
      scGeoAiReady: "AI-klaar",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Regel voor leesbare tekst",
      cheat1Rule: "Minimaal 16px tekst, 1.55-1.65 regelhoogte en maximaal 65 tekens per regel.",
      cheat2Label: "WCAG-contrastgrens",
      cheat2Rule: "Normale tekst haalt 4.5:1 contrast; grote koppen en iconen halen 3:1.",
      cheat3Label: "Mobiel tikdoel (Fitts)",
      cheat3Rule: "Elke tikknop, chip en navigatielink is op mobiel minimaal 44px hoog.",
      cheat4Label: "GPU Ease-Out beweging",
      cheat4Rule: "Animeer alleen transform en opacity met ease-out; voorkom layoutverschuivingen.",
      cheat5Label: "Productiesnelheidsnorm",
      cheat5Rule: "Hero laadt snel (LCP), nul verschuiving (CLS 0), directe klikreactie (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Zie het verschil tussen standaard AI-output en productievakwerk",
      storiesSub: "Klik op de interactieve schakelaars in elke kaart om te zien hoe strakke engineering uiterlijk, snelheid en conversie verbetert.",
      story1Title: "Vang verborgen visuele en themabugs voordat bezoekers ze zien",
      story1Desc: "Ruwe AI-code laat vaak witte flitsen bij paginawissels, subtiele 390px-overflows, lazy hero-afbeeldingen en zwak contrast achter. Schakel hieronder tussen Ronde 1 en de productie-fix.",
      storyAuditHead: "Browser- en themacontroles",
      storyAuditBtnFix: "Voer productie-fix uit ->",
      storyAuditBtnRaw: "Toon problemen uit Ronde 1",
      storyAuditR1: "Ronde 1 (Ruwe AI-output)",
      storyAuditR2: "Ronde 2 (Opgelost)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Snelheid en visuele hiërarchie vermenigvuldigen echte conversies",
      story2Desc: "Elke seconde winst op Largest Contentful Paint en elke verdwenen layoutsprong verhoogt het mobiele behoud. Vergelijk een zware standaardsjabloon met een slanke productiebuild.",
      storyPerfBtnUnopt: "Vergelijk ongeoptimaliseerde sjabloon",
      storyPerfBtnOpt: "Pas productie-optimalisatie toe ->",
      storyPerfHead: "Productietelemetrie",
      storyPerfSub: "7-daagse mobiele velddata",
      kpiLcpSpeed: "LCP-snelheid",
      kpiClsShift: "CLS-verschuiving",
      kpiConversion: "Conversie",
      dayMon: "Ma", dayTue: "Di", dayWed: "Wo", dayThu: "Do", dayFri: "Vr", daySat: "Za", daySun: "Zo",

      /* Prompt Fork Comparison */
      promptsTitle: "Hetzelfde AI-model. Een totaal ander product.",
      promptsSub: "Nauwkeurig vakjargon en heldere stapsgewijze instructies voorkomen amateuristische sjablonen vanaf de allereerste generatie.",
      forkSharedLabel: "GEDEELD DOEL",
      forkSharedGoal: "Bouw een snelle, goed converterende SaaS- of studiowebsite die onmiskenbaar oogt op desktop en 390px mobiel, foutloos werkt in donkere modus en scoort in Google en AI-zoekmachines.",
      forkBadPill: "Vage prompt van 1 regel",
      forkBadQuote: "\"Maak een coole moderne website met animaties, dark mode en SEO.\"",
      forkBad1: "Standaard paars-indigo verloop achter gecentreerde sjabloontekst",
      forkBad2: "3 gelijke icoonblokken met holle marketingkreten",
      forkBad3: "Witte schermflits bij navigeren in de donkere modus",
      forkBad4: "390px mobiele overflow + ongeoptimaliseerde afbeeldingen van 4MB",
      forkBad5: "Ontbrekende JSON-LD Schema, OG-kaarten en CSP-headers",
      forkWinPill: "Stapsgewijze productieprompt",
      forkWinQuote: "\"Stap 1: 60-30-10 tokens + zero-FOUC head boot. Stap 2: Sfeervolle hero + clamp(). Stap 3: 390px & 44px tikdoelen. Stap 4: LCP < 1.8s, WCAG AA, JSON-LD @graph & CSP-headers.\"",
      forkWin1: "Galeriewaardige mineraal- of obsidiaan-oppervlaktehiërarchie",
      forkWin2: "Concentrische kaders, subtiele filmkorrel en tactiele 60fps-feedback",
      forkWin3: "Zero-FOUC thema + behoud in Vorige/Volgende-cache",
      forkWin4: "1.1s LCP, 0.00 CLS, geverifieerd WCAG 2.2 AA-contrast",
      forkWin5: "Volledige SEO/AIO/GEO + Vercel/Cloudflare-beveiligingsheaders",

      /* Disciplines */
      catAll: "Alles (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Grafisch Ontwerp",
      catWeb: "Web & Beweging",
      catUiux: "UI / UX & CRO",
      catSeo: "Technische SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Productie & Beveiliging",
      catIcm: "Workspace / ICM",
      descGraphic: "Typografie, kerning, CMYK/RGB/Pantone, afloop voor drukwerk, vector vs. raster, filmkorrel en optisch kaderen.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, scrollgestuurde animaties, View Transitions en Zero-FOUC.",
      descUiux: "Gestaltpsychologie, wetten van Fitts en Hick, WCAG 2.2 AA, Optimistic UI, skeleton-loaders en goed converterende formulieren.",
      descSeo: "Crawl-/indexhygiëne, zoekintentie, onderwerpclusters, gekoppelde Schema JSON-LD @graph en Core Web Vitals.",
      descAiSearch: "AI Overviews, citaties in ChatGPT en Perplexity, toegang voor OAI-SearchBot, entiteitsconsistentie, llms.txt en SXO.",
      descAiWork: "CSP- en HSTS-beveiligingsheaders, Brotli/Edge CDN-caching, Vercel/Cloudflare DNS, AVG-vriendelijke analytics en oplevering.",

      /* 9 Visual Labs */
      labsTitle: "9 interactieve visuele laboratoria",
      labsSub: "Elk diagram klopt wiskundig met echte web- en drukspecificaties. Versleep schuifregelaars en wissel presets om het vak live te ervaren.",
      tab1: "Typografie & Druk",
      tab2: "Box Model & Grid",
      tab3: "60-30-10 & WCAG",
      tab4: "Gestalt & Tokens",
      tab5: "Zoeken & CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Bewegingscurves",
      tab8: "Hiërarchie & CRO",
      tab9: "OKLCH-generator",
      lab1SampleHead: "Typografisch Vakwerk & Ritme",
      lab1SampleBody: "De ideale regellengte (Measure) blijft tussen 55 en 75 tekens (ch) bij een regelhoogte van 1.55 tot 1.65. Grote koppen ogen strakker met een letterspatiëring van -0.02em tot -0.04em.",
      lab1Size: "Kopgrootte",
      lab1Tracking: "Tracking (letter-spacing)",
      lab1Leading: "Regelafstand (line-height)",
      lab1Measure: "Regellengte (Measure)",
      lab1Print1: "Houd logo's en tekst binnen de groene veilige zone.",
      lab1Print2: "Trek achtergronden volledig door tot 3mm afloop (bleed).",
      lab2Sizing: "box-sizing (vergelijk exacte geometrie)",
      lab2Width: "Opgegeven breedte",
      lab2Padding: "Binnenruimte (Padding)",
      lab2Border: "Rand (Border)",
      lab2Margin: "Buitenmarge (Margin)",
      lab3PreviewTitle: "60-30-10 balans en live WCAG-contrast",
      lab3PreviewDesc: "Broodtekst (16px) vereist >= 4.5:1 contrast (WCAG AA). Bewaar de accentkleur strikt voor primaire CTA's.",
      lab3Cta: "10% Accent-CTA",
      lab3Ratio: "CONTRASTVERHOUDING",
      lab3Presets: "60-30-10 paletpresets",
      lab3Preset1: "Mineraal Kobalt",
      lab3Preset2: "Donker Obsidiaan",
      lab3Preset3: "Botanisch",
      lab3Preset4: "Signaalkoraal",
      lab3Ink: "Tekst / Inkt HEX",
      lab3Bg: "Achtergrond HEX",
      lab4Prox: "Nabijheid",
      lab4ProxD: "Alleen witruimte groepeert items al helder zonder alles in zware kaders te sluiten.",
      lab4Sim: "Gelijkenis",
      lab4SimD: "Dezelfde kleur en vorm tonen direct een gedeelde functie of status.",
      lab4Clos: "Sluiting (Kanizsa)",
      lab4ClosD: "Het brein ziet een complete vorm, zelfs wanneer er geen doorlopende rand getekend is.",
      lab4Cont: "Continuïteit",
      lab4ContD: "Ogen volgen vanzelf vloeiende zichtlijnen over layouts en grafieken.",
      lab4Fig: "Figuur / Achtergrond",
      lab4FigD: "Sterke tonale scheiding trekt dialogen en primaire kaarten helder naar voren.",
      lab4Com: "Gemeenschappelijk Gebied",
      lab4ComD: "Een subtiele achtergrondtint groepeert elementen sneller dan dikke randen.",
      lab4Tokens: "3-laags Design Token-cascade",
      lab4Fitts: "Wet van Fitts (tikdoel)",
      lab5Info: "Informationele vraag",
      lab5Comm: "Commerciële vergelijking",
      lab5Trans: "Lokaal / Direct kopen",
      lab5SeoH: "Organisch scoren",
      lab5AioH: "AI Overviews",
      lab5GeoH: "LLM-citaties",
      lab5CeoH: "UX & conversie",
      lab5CwvTitle: "Core Web Vitals (exacte drempels)",
      lab5Lcp: "LCP (Laden)",
      lab5Inp: "INP (Responsiviteit)",
      lab5Cls: "CLS (Visuele stabiliteit)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Gebruik Flexbox voor balken en knoppenrijen langs 1 as; gebruik CSS Grid voor 2D Bento-layouts en pagina-architectuur.",
      lab6Between: "Flex: Verdeeld",
      lab6Wrap: "Flex: Omloop",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Kolommen",
      lab6Gap: "Tussenruimte (Gap)",
      lab7Linear: "Lineair (robotisch: vermijd in UI)",
      lab7EaseIn: "Ease-In (voelt traag bij klikken)",
      lab7EaseOut: "Ease-Out (strakke UI-standaard)",
      lab7Spring: "Tactiele veer met lichte overshoot",
      lab7Title: "Voel waarom Ease-Out elke UI wint",
      lab7Desc: "Alle 4 schijven finishen op precies dezelfde milliseconde, maar Ease-Out voelt direct omdat het al op beeldje 1 reageert.",
      lab7Dur: "Overgangsduur",
      lab7Btn: "Start race (vergelijk curves)",
      lab8BeforeBtn: "Voor: drukte met gelijke gewichten",
      lab8AfterBtn: "Na: Von Restorff-hiërarchie",
      lab8Sub: "Exact dezelfde tekst en prijzen: alleen de visuele hiërarchie verandert.",
      lab8Rec: "Aanbevolen",
      lab8NoteBefore: "VOOR: gelijke gewichten, concurrerende randen en nul focuspunt: bezoekers twijfelen (Wet van Hick) en vertrekken.",
      lab8NoteAfter: "NA: helder schaalcontrast, Von Restorff-focuskeuze, 60-30-10 accentbeheersing en scanbare resultaten.",
      lab9Title: "OKLCH Licht & Donker Token-generator",
      lab9Desc: "Verschuif één Hue-hoek om direct perceptueel gebalanceerde CSS-tokens voor licht papier, donker obsidiaan en accentkleur te genereren.",
      lab9Hue: "Merk-Hue hoek (0-360°)",
      lab9Chroma: "Accent-chroma (intensiteit)",
      lab9Copy: "Kopieer Licht & Donker CSS-tokens",
      lab9Copied: "CSS-tokens gekopieerd!",

      /* Launch Gate */
      gateTitle: "Interactieve Productie Launch Gate",
      gateSub: "Vink elk engineeringcriterium af dat je site al haalt. Kopieer daarna een automatisch gegenereerde stapsgewijze AI-prompt die ALLEEN je resterende gaten oplost.",
      gateScoreLabel: "LANCEERSCORE",
      gateCopyFix: "Kopieer AI-fixprompt voor openstaande punten",
      gateReset: "Checklist resetten",
      gateReadyAll: "16/16 Klaar voor lancering!",
      gateCopiedPrefix: "Fixprompt gekopieerd!",
      gateRemainingTpl: "{done}/{total} gehaald · nog {left} over",
      gateTrackVisual: "Visueel & Thema",
      gateTrackSpeed: "Snelheid & Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Beveiliging & Livegang",

      /* Prompts Studio */
      bpTitle: "30 productieklare website-prompts",
      bpSub: "Heldere 5-stappenprompts ontworpen voor indrukwekkende websites, Next.js + Tailwind v4, gratis GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO en beveiligingsheaders.",
      bpViewAll: "Open Prompt Studio (Alle 30 + Live aanpasser)",
      promptsPageTitle: "30 AI-prompts voor productiewebsites",
      promptsPageLead: "Vul hieronder eenmalig je projectgegevens in en elk stapsgewijs plan werkt direct live bij. Omvat indrukwekkende builds, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO en Playwright CI.",
      promptsSearchPh: "Zoek stappen: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Naam",
      varNicheLabel: "[NICHE] Branche",
      varAudienceLabel: "[AUDIENCE] Doelgroep",
      varMoodLabel: "[MOOD] Visuele toon",
      varProjectPh: "bijv. Atelier Solis",
      varNichePh: "bijv. boetiek-architectuurstudio",
      varAudiencePh: "bijv. huiseigenaren en oprichters",
      varMoodPh: "bijv. architecturaal mineraalpapier + kobalt",
      pCatAll: "Alles (30)",
      pCatBuild: "01. Indrukwekkende Bouw",
      pCatCraft: "02. Interactie & Beweging",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Snelheid & Vitals",
      pCatUx: "05. Mobiel & WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Productie & Livegang",
      promptLangNote: "Engelse prompt (geoptimaliseerd voor AI)",
      copyBtn: "Kopieer prompt",
      copiedBtn: "Gekopieerd!",
      emptyPrompts: "Geen promptblauwdrukken gevonden voor",

      /* Gallery */
      gal1Title: "Grafisch vakwerk & kleursystemen",
      gal1Sub: "CMYK, Pantone, afloop, optische hiërarchie",
      gal2Title: "UI-systemen & interactief vakmanschap",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Ruimte, grids & snelheid",
      gal3Sub: "Subgrid, 60fps beweging, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Moderne zoekmatrix: SEO, AIO, GEO, CEO & SXO",
      matrixSub: "Exacte verschillen tussen zoek- en conversiedisciplines en wat je op productiesites optimaliseert.",
      thAcronym: "Afkorting",
      thFullName: "Volledige naam",
      thSurface: "Platform",
      thOptimize: "Wat je optimaliseert",
      thKpi: "Kern-KPI",
      mxSeoOpt: "Crawl-/indexhygiëne, Core Web Vitals, On-Page hiërarchie, Schema JSON-LD, onderwerpclusters en backlinks.",
      mxSeoKpi: "Posities, klikken, CTR",
      mxAioOpt: "Answer-First samenvattingen van 40 tot 60 woorden direct onder H2-koppen, schone HTML-lijsten en E-E-A-T-bewijs.",
      mxAioKpi: "AI Overview-citaties",
      mxGeoOpt: "Verifieerbare cijfers, HTML-vergelijkingstabellen, Entity Schema (sameAs), AI-zoekbots en /llms.txt.",
      mxGeoKpi: "LLM-citatieaandeel",
      mxCeoOpt: "Systematisch expertpubliceren (Pillar + Cluster + interactieve tools) dat zowel SEO als GEO voedt.",
      mxCeoKpi: "Thematische autoriteit",
      mxSxoOpt: "Laadtijd onder 1.8s, strakke mobiele UI, drempelloze formulieren en duidelijke visuele hiërarchie.",
      mxSxoKpi: "Conversiepercentage (%)",

      /* Encyclopedia */
      glossaryTitle: "Volledige encyclopedie: 660 vak- en stacktermen",
      glossarySub: "Doorzoek 660 echte concepten uit grafisch ontwerp, Next.js App Router, GSAP, Tailwind v4, Three.js, Big-Tech design systems, Supabase RLS, Stripe en SEO/AIO/GEO.",
      searchPlaceholder: "Zoek 660 termen: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "BEHEERST",
      loadMore: "Meer termen laden",
      showAll: "Alle 660 tonen",
      practiceTag: "IN DE PRAKTIJK / AI:",
      emptyTerms: "Geen overeenkomende termen gevonden voor",

      /* FAQs */
      faqTitle: "Veelgestelde vragen",
      faq1Q: "Moet ik kunnen programmeren om Plinta te gebruiken?",
      faq1A: "Nee. Elke term, elk visueel lab en elke 5-stappenprompt is geschreven voor moderne designers die AI-tools (Antigravity, Claude, Cursor, Lovable, Bolt) aansturen om zonder handmatig coderen productiewebsites te bouwen.",
      faq2Q: "Is Plinta 100% gratis en open source?",
      faq2A: "Ja. Uitgebracht onder de MIT-licentie zonder betaalmuren, zonder accounts en zonder API-sleutels. Alles wat in dure designopleidingen wordt geleerd, staat hier openlijk gedocumenteerd.",
      faq3Q: "Waarom blijven de AI-prompts zelf in het Engels?",
      faq3A: "Ook als je de interface in een van de 14 talen gebruikt, zorgen nauwkeurige Engelse prompt-sjablonen ervoor dat AI-codeermodellen CSS-, WCAG-, SEO- en beveiligingsregels met maximale precisie volgen.",
      faq4Q: "Hoe gebruik ik de aanpasser in Prompt Studio?",
      faq4A: "Open de pagina AI-prompts, vul eenmalig je projectnaam, branche, doelgroep en visuele toon in, en alle 30 productierichtlijnen worden live bijgewerkt om met 1 klik te kopiëren.",
      faq5Q: "Slaat de Launch Gate mijn voortgang op?",
      faq5A: "Ja. Je checklist, beheerste termen, stappenplantaken, themakeuze en taal blijven lokaal in je browser bewaard via localStorage zonder enige accounttracking.",
      faq6Q: "Kan ik deze prompts gebruiken met React, Next.js of gewone HTML?",
      faq6A: "Ja. Elke stap richt zich op universeel webvakmanschap: tokens, concentrische layouts, Core Web Vitals, toegankelijkheid, gekoppeld Schema en HTTP-beveiligingsheaders voor elke stack.",

      /* Resources & Footer */
      resourcesTitle: "36 officiële documentaties, design systems en open standaarden",
      resourcesSub: "Primaire documentatie van Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare en W3C.",
      supportTitle: "Bouw en lanceer betere sites helemaal gratis",
      supportDesc: "Open-source visuele vakopleiding voor moderne AI-webdesigners. Verken alle 30 productieprompts, volg je 7-fasenplan of geef een ster op GitHub.",
      btnGithubRepo: "GitHub-repository",
      footerResources: "Bronnen",
      footerProject: "Project",
      footerFaq: "Veelgestelde vragen",
      footerTag: "Open visueel naslagwerk in 14 talen voor moderne AI-webdesigners",
      footerLegal: "MIT-licentie · Nul tracking · Nul betaalmuren",

      /* Roadmap & 404 */
      roadmapTitle: "Stapsgewijs leerplan in 7 fasen naar meesterschap",
      roadmapLead: "Volg de exacte leervolgorde die speciaal is ontworpen zodat moderne AI-designers complete productieprojecten opleveren zonder handmatig te programmeren.",
      progressPlan: "VOORTGANG LEERPLAN",
      errTitle: "HTTP 404: Pagina buiten het grid",
      errDesc: "Deze URL bestaat niet. Een nette productiearchitectuur geeft een echte 404-status terug met direct themabehoud en duidelijke paden terug de site in.",
      errBack: "Terug naar Plinta",

      nonBgNotice: "De interface, visuele labs, Launch Gate, veelgestelde vragen, prompttitels/-uitleg en het stappenplanoverzicht zijn naar het Nederlands vertaald. De technische prompt-sjablonen en de gedetailleerde definities van de 660 termen blijven in standaard internationaal Engels voor maximale AI-nauwkeurigheid.",

      auditBefore: [
        { k: "theme-fouc", d: "Witte flits bij paginawissel in donkere modus", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Horizontale schuifbalk (+28px) bij 390px breedte", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero-afbeelding gebruikt loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Contrast van gedempt bijschrift is 3.2:1 (vereist 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Geen CSP- of HSTS-beveiligingsheaders ingesteld", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Head-bootscript + bfcache-synchronisatie actief", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Nul overflow bij 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2 preload (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Alle teksten en donkere vlakken >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options en nosniff gereed", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Zero-FOUC donker/licht bootscript in <head> + bfcache pageshow-synchronisatie",
        g2: "Gedisciplineerde 60-30-10 kleurtokens en concentrische hoekstralen",
        g3: "Nul horizontale overflow op 390px en 320px + 44px tikdoelen",
        g4: "WCAG 2.2 AA-contrast (>= 4.5:1) en zichtbare :focus-visible ringen",
        g5: "Hero LCP-afbeelding heeft fetchpriority='high' (nooit lazy-loaded)",
        g6: "Expliciete width/height op alle afbeeldingen + metrisch afgestemde font-fallbacks (CLS 0)",
        g7: "Alleen GPU-overgangen (transform/opacity) + prefers-reduced-motion",
        g8: "Zelf-gehoste WOFF2-subsets + uitgestelde (defer) JS-scripts",
        g9: "Unieke <title>, <meta description>, canonical en 1200x630 Open Graph",
        g10: "Gekoppeld JSON-LD @graph-schema (Organization + WebSite + FAQ)",
        g11: "Answer-First H2-samenvattingen van 40-60w + semantische HTML-vergelijkingstabellen",
        g12: "robots.txt (AI-zoekbots geconfigureerd), sitemap.xml en /llms.txt",
        g13: "HTTP-beveiligingsheaders (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Eigen 404-pagina + getest contactformulier met honeypot-antispam",
        g15: "Geen gelekte API-sleutels/.env-bestanden en een schone .gitignore",
        g16: "HTTPS SSL geverifieerd, privacyvriendelijke analytics en aangemeld bij Search Console"
      },

      prompts: {
        p01: {
          title: "Stapsgewijze bouw van een vlaggenschipwebsite (prijswaardig niveau)",
          why: "Een helder 5-stappenplan dat elke AI-codeeragent vanuit een lege map naar een samenhangende website van galerijniveau leidt zonder sjabloonrommel."
        },
        p02: {
          title: "Sfeervolle Hero-sectie met ingekaderde live voorvertoning",
          why: "Ontwerpt een onvergetelijk eerste scherm dat een subtiel getextureerd horizonverloop, uitgebalanceerde koptipografie, zwevende navigatie en een interactief kader combineert."
        },
        p03: {
          title: "Foutloze Licht & Donker thema-architectuur (geen flits bij wisselen)",
          why: "Bant themaflikkeringen tussen pagina's, in de Vorige/Volgende-cache (bfcache) en bij afwijkende SVG-diagrammen definitief uit."
        },
        p04: {
          title: "Herkenbare monumentale footer met sfeervolle gloed",
          why: "Verandert de onderkant van je site in een iconische redactionele afsluiting met heldere navigatie, conversieprikkel en een merkwoordmerk over de volle breedte."
        },
        p05: {
          title: "Afwisselende kaart-in-kaart verhaalblokken met interactieve visuals",
          why: "Vervangt saaie tekstblokken door afwisselende 50/50-kaarten met interactieve mini-interfaces, live schakelaars en concentrische kaders."
        },
        p06: {
          title: "Tactiele 60fps micro-interacties en GPU-scrollchoreografie",
          why: "Geeft knoppen, tabbladen, popovers en scrollonthullingen een directe fysieke respons strikt op GPU-lagen, met volledige ondersteuning voor verminderde beweging."
        },
        p07: {
          title: "Interactieve Voor vs. Na bewijsvergelijkingsmodule",
          why: "Bouwt een glashelder visueel vergelijkingsblok (vertakkend van 1 uitdaging naar Amateuristisch vs. Gepolijst resultaat) dat klanten direct overtuigt."
        },
        p08: {
          title: "Interactieve live playground / micro-tool zonder registratie",
          why: "Bouwt een direct reagerende interactieve widget (calculator, configurator of live visualisator) die betrokkenheid en backlinks sterk verhoogt."
        },
        p09: {
          title: "Core Web Vitals-revisie: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Optimaliseert systematisch laadsnelheid, interactiviteit en layoutstabiliteit om 95-100 te scoren in Lighthouse Mobile."
        },
        p10: {
          title: "Pijplijn voor zelf-gehoste WOFF2-subsets en vloeiende typografie",
          why: "Richt strakke vloeiende typografie in met lokaal gehoste WOFF2-lettertypes, metrisch passende fallbacks en een moeiteloos leesritme."
        },
        p11: {
          title: "Responsieve mediapijplijn (AVIF/WebP, srcset en videoposters)",
          why: "Rekent af met zware mediabestanden van meerdere megabytes via moderne AVIF/WebP-levering, responsieve srcset-breedtes en lichte videoposters."
        },
        p12: {
          title: "Productie-codedieet en opschoning van afhankelijkheden",
          why: "Verwijdert ongebruikte CSS, logge externe pakketten en overbodige DOM-wrappers zodat je frontend slank, snel en onderhoudbaar blijft."
        },
        p13: {
          title: "Precisie-revisie voor mobiele layouts op 390px en 320px",
          why: "Garandeert dat elke sectie, tabel, header en modal natuurlijk aanvoelt op smartphones van 390px en 320px zonder horizontaal afsnijden."
        },
        p14: {
          title: "Volledige WCAG 2.2 AA-toegankelijkheid en toetsenbordafwerking",
          why: "Versterkt contrast, toetsenbordnavigatie, ARIA-statussen, focusbeheer en semantische landmarks om moeiteloos te slagen voor WCAG 2.2 AA."
        },
        p15: {
          title: "Hoog-converterende teksten en wrijvingsloze funnel-upgrade (CRO)",
          why: "Schrapt vage AI-modewoorden, verscherpt de waardepropositie, verbetert CTA-hiërarchie en haalt drempels uit aanvraagformulieren."
        },
        p16: {
          title: "Complete randgevallen: laadskeletons, leeg, fout en 404-pagina",
          why: "Polijst elk praktisch randgeval, van laadskeletons en lege zoekresultaten tot formulierfouten en een 404-route in huisstijl."
        },
        p17: {
          title: "Complete technische SEO, metatags, Open Graph en sitemap-inrichting",
          why: "Zorgt voor schone indexeerbaarheid, unieke titels en beschrijvingen, canonicals, 1200x630 sociale kaarten, robots.txt en XML-sitemaps."
        },
        p18: {
          title: "Gekoppelde Entity JSON-LD Schema (@graph) architectuur",
          why: "Bouwt één schoon, onderling verbonden Schema.org JSON-LD @graph dat je merk, website, diensten en FAQ's foutloos koppelt."
        },
        p19: {
          title: "GEO- en AIO-architectuur voor citaties in AI-zoekmachines",
          why: "Structureert koppen, Answer-First samenvattingen, semantische vergelijkingstabellen, crawler-rechten en /llms.txt zodat AI-zoekmachines je merk correct citeren."
        },
        p20: {
          title: "Schoon meertalig (i18n) systeem met directe taalwissel",
          why: "Koppelt een overzichtelijk meertalig UI-woordenboek met vlaggenmenu, opgeslagen taalvoorkeur, directe DOM-updates en nul halfvertaalde resten."
        },
        p21: {
          title: "Productie-beveiligingsheaders en cachingregels (Vercel / Cloudflare)",
          why: "Genereert kant-en-klare HTTP-beveiligingsheaders en onveranderlijke edge-cachingregels voor Vercel, Cloudflare Pages of Netlify."
        },
        p22: {
          title: "Productie-contact- en leadformulier (validatie, antispam, bezorging)",
          why: "Koppelt een statisch of full-stack contactformulier met toegankelijke validatie, honeypot-spambescherming, serverless e-mailbezorging en duidelijke feedback."
        },
        p23: {
          title: "Meedogenloze pre-launch productieaudit en directe bugfix-ronde",
          why: "Dwingt de AI om vleierij te laten varen, elk bestand te inspecteren op echte productiefouten, ze op ernst te rangschikken en meteen op te lossen."
        },
        p24: {
          title: "Livegang, eigen domein-DNS, analytics en klantoverdracht",
          why: "Levert een waterdicht livegangdraaiboek met Git -> Vercel/Cloudflare-deploy, DNS/SSL, privacyvriendelijke analytics en klantdocumentatie."
        },
        p25: {
          title: "Next.js App Router + Tailwind CSS v4 productiearchitectuur",
          why: "Volgt de officiële Next.js 15/16- en Tailwind v4-architectuur: standaard RSC, minimale client-componenten, next/font, next/image, Metadata API en dynamische next/og-kaarten."
        },
        p26: {
          title: "Gratis GSAP-suite (ScrollTrigger + SplitText + Flip) & Lenis-choreografie",
          why: "Regisseert agency-waardige ScrollTrigger-, SplitText- en Flip-animaties gesynchroniseerd met Lenis, met gsap.context(), matchMedia() en reduced-motion-veiligheid."
        },
        p27: {
          title: "Three.js / React Three Fiber 3D Hero (Draco, KTX2 & nul VRAM-lekken)",
          why: "Levert een vloeiende, lichte interactieve 3D-hero met Draco + KTX2-compressie, begrensde pixelratio, on-demand rendering, volledige GPU-opruiming en WebP-fallback."
        },
        p28: {
          title: "Supabase Postgres RLS + idempotente Stripe-webhooks en Resend-pijplijn",
          why: "Verhardt full-stack SaaS-authenticatie, Postgres Row Level Security, geverifieerde idempotente Stripe-facturatiewebhooks en geauthenticeerde transactionele e-mail."
        },
        p29: {
          title: "Big-Tech & senior vakafwerking (C.R.A.P., 8px-grid & randgevallen)",
          why: "Past senior vakstandaarden toe uit Apple HIG, Stripe, Linear en frontend-communities: strikte 4/8px-afstanden, C.R.A.P., gelaagde schaduwen en extreme randgevallen."
        },
        p30: {
          title: "Playwright E2E, visuele regressie & GitHub Actions CI/CD-pijplijn",
          why: "Richt geautomatiseerde Playwright end-to-end tests, visuele regressiesnapshots over meerdere schermformaten en een GitHub Actions-kwaliteitspoort in."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Week 1 t/m 2",
          title: "Basis van Visueel Vakmanschap & Grafisch Ontwerp",
          summary: "Voordat je softwaretrucs of visuele trends najaagt, beheers je de vijf blijvende pijlers: typografie, hiërarchie, gridsystemen, kleur en negatieve ruimte. Ze bepalen affiches, merkidentiteiten, mobiele apps en websites."
        },
        "phase-2": {
          weeks: "Week 3 t/m 4",
          title: "UI-vakmanschap, Auto Layout, Componenten & Design Systems",
          summary: "Maak de stap van losse plaatjes naar systematisch interface-ontwerp. Beheers het ruimtelijke 8px-grid, design tokens, interactieve componentstaten en WCAG-contrastcontrole."
        },
        "phase-3": {
          weeks: "Week 5 t/m 6",
          title: "UX-psychologie, Informatiearchitectuur & Gebruikersonderzoek",
          summary: "Dit scheidt visuele decorateurs van hooggewaardeerde productdesigners. Leer menselijke beslispsychologie, wrijvingsloze stromen, heuristische audits en echte gebruikstests."
        },
        "phase-4": {
          weeks: "Week 7 t/m 8",
          title: "Webarchitectuur, HTML/CSS-beheersing, Beweging & Prestaties",
          summary: "Zelfs als je je specialiseert in design, vermenigvuldigt kennis van semantische HTML, CSS Box Model, Grid/Flexbox, vloeiende clamp()-typografie en Core Web Vitals je vakmanschap en marktwaarde."
        },
        "phase-5": {
          weeks: "Week 9 t/m 10",
          title: "Volledig SEO-meesterschap: Technisch, On-Page & Off-Page",
          summary: "Beheers hoe zoekmachines pagina's crawlen, renderen, indexeren en rangschikken. Een prachtige site zonder organische vindbaarheid is een reclamebord in de woestijn."
        },
        "phase-6": {
          weeks: "Week 11 t/m 12",
          title: "AIO, GEO, CEO / SXO & Senior Klantproces",
          summary: "Verenig elke vaardigheid tot de meest waardevolle expertise van dit moment: websites en contentmotoren bouwen die scoren in Google, citaties verdienen in ChatGPT/Perplexity/Gemini en bezoekers omzetten in omzet."
        },
        "phase-7": {
          weeks: "Week 13 t/m 14",
          title: "Moderne AI-webdesigner (zonder code): van briefing tot livegang",
          summary: "Alles wat nodig is om zelfstandig complete websites van bureaukwaliteit te leveren met AI-agents zonder handmatig te coderen: DESIGN.md-specificaties, MCP-workflows, Git, Vercel/Cloudflare, DNS, formulieren, privacyvriendelijke analytics en overdracht."
        }
      }
    },

    pl: {
      /* Navigation & Common */
      skipLink: "Przejdź do treści",
      navAtlas: "Plinta",
      navGodMode: "Przewodnik God-Mode",
      navTools: "Narzędzia (47)",
      navArticles: "Artykuły",
      navHistory: "Historia",
      catArtSketch: "Sztuka i Szkic",
      catArch: "Architektura i Historia",
      catBackend: "Backend i Systemy",
      catDevops: "Bezpieczeństwo, Git i DevOps",
      catAiEng: "AI Eng i Senior",
      eli5Tag: "WYOBRAŹ TO SOBIE JAKO:",
      lvlLabel: "POZIOM:",
      lvlAll: "Wszystkie poziomy",
      lvlNewbie: "Początkujący",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Laboratoria",
      navAiPrompts: "Prompty AI",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Słownik (660)",
      navRoadmap: "Plan nauki",
      themeTitle: "Przełącz motyw jasny / ciemny",
      chooseLangLabel: "Wybierz język",
      menuLabel: "Menu",

      /* Hero */
      heroBadgeNew: "NOWOŚĆ",
      heroPill: "30 promptów krok po kroku do stron produkcyjnych ->",
      heroTitle: "Wizualny atlas rzemiosła dla projektantów stron AI",
      heroLead: "Opanuj 660 praktycznych pojęć z projektowania graficznego, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, bezpieczeństwa Supabase/Stripe oraz SEO/AIO/GEO bez ręcznego pisania kodu.",
      heroCopyPill: "$ Kopiuj 1-linijkową specyfikację produkcyjną",
      ctaLabs: "Otwórz 9 laboratoriów",
      ctaPrompts: "30 promptów produkcyjnych",
      ctaRoadmap: "Plan krok po kroku",
      ctaGlossary: "Wróć do słownika (660)",
      copiedShort: "Skopiowano!",

      /* Hero Showcase */
      scTabTokens: "Tokeny 60-30-10",
      scTabChecks: "Autotest przeglądarki",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "GOTOWE DO PRODUKCJI",
      scTokTitle: "Mineralny papier + koncentryczna głębia",
      scTokDesc: "Zdyscyplinowane 60% spokojnego tła, 30% wyniesionych kart i 10% świetlistego akcentu kobaltowego nadaje stronom spokojny autorytet w trybie jasnym i ciemnym.",
      sw60: "60% Tło",
      sw30: "30% Powierzchnia",
      sw10: "10%",
      scKpiContrast: "Kontrast",
      scKpiRadii: "Zaokrąglenia",
      scKpiConcentric: "Koncentryczne",
      scKpiTheme: "Motyw",
      scKpiZeroFouc: "Zero FOUC",
      scChkTitle: "Zweryfikuj każdy widok przed publikacją",
      scChkDesc: "Świetne kierowanie AI nie kończy się na desktopie 1440px. Sprawdź tablet 768px, telefon 390px, rozmiar stref dotyku, obrysy fokusu oraz zachowanie motywu przy cofaniu i ponawianiu.",
      scChk1Desc: "0px poziomego przewijania we wszystkich sekcjach",
      scChk2Desc: "Wszystkie przyciski i linki >= 44x44px",
      scChk3Desc: "Zero mignięcia przy odświeżaniu i przycisku Wstecz",
      scVitTitle: "Szybkość poniżej 2 s i zero skoków układu",
      scVitDesc: "Wstępnie ładuj kluczowe podzbiory WOFF2, ustaw fetchpriority=\"high\" na głównych mediach LCP, zablokuj width/height na obrazach i animuj wyłącznie właściwości GPU.",
      scVitClsNote: "Zero przesunięć",
      scGeoTitle: "Pozycjonuj w Google i zdobywaj cytowania w AI",
      scGeoDesc: "Połącz podsumowania Answer-First (40-60 słów) pod opisowymi nagłówkami H2 z semantycznymi tabelami porównawczymi, powiązanym grafem JSON-LD @graph, regułami botów oraz /llms.txt.",
      scGeoSchema: "Schemat",
      scGeoConnected: "Połączony",
      scGeoBots: "Boty GEO",
      scGeoOpen: "Otwarte",
      scGeoIndex: "Indeks",
      scGeoAiReady: "Gotowe na AI",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Zasada czytelnego tekstu",
      cheat1Rule: "Minimum 16px tekstu, interlinia 1.55-1.65 i maksymalnie 65 znaków w wierszu.",
      cheat2Label: "Próg kontrastu WCAG",
      cheat2Rule: "Zwykły tekst osiąga kontrast 4.5:1; duże nagłówki i ikony osiągają 3:1.",
      cheat3Label: "Cel dotykowy Fittsa",
      cheat3Rule: "Każdy przycisk dotykowy, chip i link nawigacji ma na telefonie co najmniej 44px wysokości.",
      cheat4Label: "Ruch GPU Ease-Out",
      cheat4Rule: "Animuj wyłącznie transform i opacity z ease-out; zero przesunięć układu.",
      cheat5Label: "Poprzeczka szybkości produkcyjnej",
      cheat5Rule: "Hero ładuje się szybko (LCP), zero skoku (CLS 0), natychmiastowa reakcja (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Zobacz różnicę między surowym wynikiem AI a rzemiosłem produkcyjnym",
      storiesSub: "Kliknij interaktywne przełączniki w każdej karcie, aby zobaczyć, jak dyscyplina inżynierska zmienia wygląd, szybkość i konwersję.",
      story1Title: "Wychwytuj ukryte błędy wizualne i motywu przed użytkownikami",
      story1Desc: "Surowy kod AI często zostawia białe mignięcia przy zmianie stron, subtelne przepełnienia przy 390px, leniwe ładowanie głównego obrazu i słaby kontrast. Przełącz poniżej między Rundą 1 a poprawką produkcyjną.",
      storyAuditHead: "Testy przeglądarki i motywu",
      storyAuditBtnFix: "Uruchom poprawkę produkcyjną ->",
      storyAuditBtnRaw: "Pokaż błędy Rundy 1",
      storyAuditR1: "Runda 1 (Surowy wynik AI)",
      storyAuditR2: "Runda 2 (Poprawione)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Szybkość i hierarchia wizualna mnożą realne konwersje",
      story2Desc: "Każda sekunda urwana z Largest Contentful Paint i każdy wyeliminowany skok układu podnoszą retencję mobilną. Porównaj ciężki szablon ze zoptymalizowanym wdrożeniem.",
      storyPerfBtnUnopt: "Porównaj niezoptymalizowany szablon",
      storyPerfBtnOpt: "Zastosuj optymalizację produkcyjną ->",
      storyPerfHead: "Telemetria produkcyjna",
      storyPerfSub: "7-dniowe dane mobilne",
      kpiLcpSpeed: "Szybkość LCP",
      kpiClsShift: "Przesunięcie CLS",
      kpiConversion: "Konwersja",
      dayMon: "Pon", dayTue: "Wt", dayWed: "Śr", dayThu: "Czw", dayFri: "Pt", daySat: "Sob", daySun: "Nie",

      /* Prompt Fork Comparison */
      promptsTitle: "Ten sam model AI. Zupełnie inny produkt.",
      promptsSub: "Precyzyjne słownictwo rzemieślnicze i jasne instrukcje krok po kroku eliminują amatorskie szablony już przy pierwszej generacji.",
      forkSharedLabel: "WSPÓLNY CEL",
      forkSharedGoal: "Zbuduj szybką, konwertującą stronę SaaS lub studia, która wygląda wyraziście na desktopie i telefonie 390px, ma bezbłędny tryb ciemny i rankuje w Google oraz wyszukiwarkach AI.",
      forkBadPill: "Ogólnikowy prompt 1-linijkowy",
      forkBadQuote: "\"Zrób mi fajną nowoczesną stronę z animacjami, trybem ciemnym i SEO.\"",
      forkBad1: "Domyślny fioletowo-indygo gradient pod wyśrodkowanym tekstem z szablonu",
      forkBad2: "3 identyczne boksy z ikonami i pustymi sloganami",
      forkBad3: "Biały błysk ekranu podczas przechodzenia między stronami w trybie ciemnym",
      forkBad4: "Przepełnienie poziome na 390px + niezoptymalizowane obrazy po 4MB",
      forkBad5: "Brak Schema JSON-LD, kart OG i nagłówków CSP",
      forkWinPill: "Produkcyjny prompt krok po kroku",
      forkWinQuote: "\"Krok 1: tokeny 60-30-10 + skrypt zero-FOUC w head. Krok 2: nastrojowy Hero + clamp(). Krok 3: 390px i cele 44px. Krok 4: LCP < 1.8s, WCAG AA, JSON-LD @graph i nagłówki CSP.\"",
      forkWin1: "Galeryjna hierarchia powierzchni z mineralnego papieru lub obsydianu",
      forkWin2: "Koncentryczne ramowanie, subtelne ziarno filmu i dotykowa reakcja 60fps",
      forkWin3: "Motyw zero-FOUC + zachowanie stanu w pamięci Wstecz/Dalej",
      forkWin4: "LCP 1.1s, CLS 0.00, zweryfikowany kontrast WCAG 2.2 AA",
      forkWin5: "Pełne SEO/AIO/GEO + nagłówki bezpieczeństwa Vercel/Cloudflare",

      /* Disciplines */
      catAll: "Wszystkie (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Projektowanie graficzne",
      catWeb: "Web i animacja",
      catUiux: "UI / UX i CRO",
      catSeo: "Techniczne SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Produkcja i bezpieczeństwo",
      catIcm: "Workspace / ICM",
      descGraphic: "Typografia, kerning, CMYK/RGB/Pantone, spad drukarski, wektor vs. raster, ziarno filmu i kadrowanie optyczne.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, animacje sterowane przewijaniem, View Transitions i Zero-FOUC.",
      descUiux: "Psychologia Gestalt, prawa Fittsa i Hicka, WCAG 2.2 AA, Optimistic UI, szkielety ładowania i skuteczne formularze.",
      descSeo: "Higiena indeksowania, intencja wyszukiwania, klastry tematyczne, powiązana Schema JSON-LD @graph i Core Web Vitals.",
      descAiSearch: "AI Overviews, cytowania w ChatGPT i Perplexity, dostęp OAI-SearchBot, spójność encji, llms.txt i SXO.",
      descAiWork: "Nagłówki bezpieczeństwa CSP i HSTS, cache Brotli/Edge CDN, DNS Vercel/Cloudflare, analityka RODO i przekazanie projektu.",

      /* 9 Visual Labs */
      labsTitle: "9 interaktywnych laboratoriów wizualnych",
      labsSub: "Każdy diagram jest matematycznie zgodny ze standardami sieci i druku. Przesuwaj suwaki i zmieniaj ustawienia, aby poczuć rzemiosło na żywo.",
      tab1: "Typografia i druk",
      tab2: "Box Model i siatka",
      tab3: "60-30-10 i WCAG",
      tab4: "Gestalt i tokeny",
      tab5: "Wyszukiwanie i CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Krzywe ruchu",
      tab8: "Hierarchia i CRO",
      tab9: "Generator OKLCH",
      lab1SampleHead: "Rzemiosło i rytm typografii",
      lab1SampleBody: "Optymalna długość wiersza (Measure) mieści się między 55 a 75 znakami (ch) przy interlinii od 1.55 do 1.65. Duże nagłówki zyskują zwartość przy świetle międzyznakowym od -0.02em do -0.04em.",
      lab1Size: "Rozmiar nagłówka",
      lab1Tracking: "Światło (letter-spacing)",
      lab1Leading: "Interlinia (line-height)",
      lab1Measure: "Szerokość wiersza (Measure)",
      lab1Print1: "Trzymaj logo i tekst wewnątrz zielonej strefy bezpiecznej.",
      lab1Print2: "Rozciągnij tła aż do zewnętrznego spadu 3mm.",
      lab2Sizing: "box-sizing (porównaj dokładną geometrię)",
      lab2Width: "Deklarowana szerokość",
      lab2Padding: "Wypełnienie (Padding)",
      lab2Border: "Obramowanie (Border)",
      lab2Margin: "Margines (Margin)",
      lab3PreviewTitle: "Balans 60-30-10 i kontrast WCAG na żywo",
      lab3PreviewDesc: "Tekst główny (16px) wymaga kontrastu >= 4.5:1 (WCAG AA). Akcent zostaw wyłącznie dla głównych przycisków CTA.",
      lab3Cta: "10% Akcent CTA",
      lab3Ratio: "WSPÓŁCZYNNIK KONTRASTU",
      lab3Presets: "Gotowe palety 60-30-10",
      lab3Preset1: "Mineralny Kobalt",
      lab3Preset2: "Ciemny Obsydian",
      lab3Preset3: "Botaniczny",
      lab3Preset4: "Sygnałowy Koral",
      lab3Ink: "HEX Tekstu / Tuszu",
      lab3Bg: "HEX Tła",
      lab4Prox: "Bliskość",
      lab4ProxD: "Same odstępy grupują elementy przejrzyście bez zamykania wszystkiego w ciężkich ramkach.",
      lab4Sim: "Podobieństwo",
      lab4SimD: "Zbieżny kolor i kształt natychmiast sygnalizują wspólną funkcję lub status.",
      lab4Clos: "Domykanie (Kanizsa)",
      lab4ClosD: "Mózg dostrzega pełny kształt nawet wtedy, gdy nie narysowano ciągłego obrysu.",
      lab4Cont: "Ciągłość",
      lab4ContD: "Wzrok naturalnie podąża za płynnymi liniami w układach i wykresach.",
      lab4Fig: "Figura / Tło",
      lab4FigD: "Wyraźne rozdzielenie tonalne wysuwa okna dialogowe i główne karty na pierwszy plan.",
      lab4Com: "Wspólny obszar",
      lab4ComD: "Subtelne zabarwienie tła grupuje elementy szybciej niż grube obramowania.",
      lab4Tokens: "3-warstwowa kaskada Design Tokens",
      lab4Fitts: "Prawo Fittsa (cel dotykowy)",
      lab5Info: "Zapytanie informacyjne",
      lab5Comm: "Porównanie komercyjne",
      lab5Trans: "Lokalnie / Zakup",
      lab5SeoH: "Pozycje organiczne",
      lab5AioH: "AI Overviews",
      lab5GeoH: "Cytowania w LLM",
      lab5CeoH: "UX i konwersja",
      lab5CwvTitle: "Core Web Vitals (dokładne progi)",
      lab5Lcp: "LCP (Ładowanie)",
      lab5Inp: "INP (Responsywność)",
      lab5Cls: "CLS (Stabilność wizualna)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Użyj Flexboxa do pasków i rzędów przycisków w 1 osi; użyj CSS Grida do układów Bento 2D i architektury całej strony.",
      lab6Between: "Flex: Rozłożone",
      lab6Wrap: "Flex: Zawijanie",
      lab6Bento: "Grid: Bento 7/5",
      lab6Col3: "Grid: 3 Kolumny",
      lab6Gap: "Odstęp (Gap)",
      lab7Linear: "Liniowa (robotyczna: unikaj w UI)",
      lab7EaseIn: "Ease-In (ospała przy kliknięciu)",
      lab7EaseOut: "Ease-Out (wyrazisty standard UI)",
      lab7Spring: "Sprężysty odskok dotykowy",
      lab7Title: "Poczuj, dlaczego Ease-Out wygrywa w każdym UI",
      lab7Desc: "Wszystkie 4 krążki docierają do mety w tej samej milisekundzie, ale Ease-Out wydaje się natychmiastowy, bo reaguje od pierwszej klatki.",
      lab7Dur: "Czas trwania przejścia",
      lab7Btn: "Rozpocznij wyścig (porównaj krzywe)",
      lab8BeforeBtn: "Przed: chaos równych wag",
      lab8AfterBtn: "Po: hierarchia Von Restorffa",
      lab8Sub: "Identyczny tekst i ceny: zmienia się wyłącznie hierarchia wizualna.",
      lab8Rec: "Polecany",
      lab8NoteBefore: "PRZED: równe wagi, konkurujące obramowania i brak punktu skupienia: użytkownicy wahają się (Prawo Hicka) i wychodzą.",
      lab8NoteAfter: "PO: wyraźny kontrast skali, wyróżniony poziom Von Restorffa, powściągliwy akcent 60-30-10 i czytelne efekty.",
      lab9Title: "Generator tokenów OKLCH (Jasny i Ciemny)",
      lab9Desc: "Przesuń jeden kąt barwy (Hue), aby błyskawicznie wygenerować zrównoważone percepcyjnie tokeny CSS dla jasnego papieru, ciemnego obsydianu i akcentu.",
      lab9Hue: "Kąt barwy marki Hue (0-360°)",
      lab9Chroma: "Nasycenie akcentu (Chroma)",
      lab9Copy: "Kopiuj tokeny CSS (Jasny i Ciemny)",
      lab9Copied: "Skopiowano tokeny CSS!",

      /* Launch Gate */
      gateTitle: "Interaktywny Produkcyjny Launch Gate",
      gateSub: "Odznacz każde kryterium inżynierskie, które Twoja strona już spełnia. Następnie skopiuj automatycznie wygenerowany prompt naprawczy AI krok po kroku wyłącznie dla brakujących punktów.",
      gateScoreLabel: "WYNIK WDROŻENIA",
      gateCopyFix: "Kopiuj prompt naprawczy AI dla nieodznaczonych",
      gateReset: "Resetuj listę",
      gateReadyAll: "16/16 Gotowe do publikacji!",
      gateCopiedPrefix: "Skopiowano prompt naprawczy!",
      gateRemainingTpl: "{done}/{total} zaliczonych · pozostało {left}",
      gateTrackVisual: "Wizualia i Motyw",
      gateTrackSpeed: "Szybkość i Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Bezpieczeństwo i Start",

      /* Prompts Studio */
      bpTitle: "30 gotowych promptów do stron produkcyjnych",
      bpSub: "Przejrzyste 5-etapowe prompty zaprojektowane pod zjawiskowe strony, Next.js + Tailwind v4, darmowy GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO i nagłówki bezpieczeństwa.",
      bpViewAll: "Otwórz Prompt Studio (Wszystkie 30 + Edytor na żywo)",
      promptsPageTitle: "30 produkcyjnych promptów AI do tworzenia stron",
      promptsPageLead: "Wpisz poniżej dane swojego projektu raz, a wszystkie 30 planów zaktualizuje się na żywo. Obejmuje efektowne wdrożenia, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO i Playwright CI.",
      promptsSearchPh: "Szukaj kroków: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Nazwa",
      varNicheLabel: "[NICHE] Branża",
      varAudienceLabel: "[AUDIENCE] Odbiorcy",
      varMoodLabel: "[MOOD] Klimat wizualny",
      varProjectPh: "np. Atelier Solis",
      varNichePh: "np. butikowe studio architektury",
      varAudiencePh: "np. właściciele domów i founderzy",
      varMoodPh: "np. architektoniczny papier mineralny + kobalt",
      pCatAll: "Wszystkie (30)",
      pCatBuild: "01. Efektowna Budowa",
      pCatCraft: "02. Interakcja i Ruch",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Szybkość i Vitals",
      pCatUx: "05. Mobile i WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Produkcja i Publikacja",
      promptLangNote: "Prompt po angielsku (zoptymalizowany pod AI)",
      copyBtn: "Kopiuj prompt",
      copiedBtn: "Skopiowano!",
      emptyPrompts: "Żadne szablony promptów nie pasują do",

      /* Gallery */
      gal1Title: "Rzemiosło graficzne i systemy barw",
      gal1Sub: "CMYK, Pantone, spad, hierarchia optyczna",
      gal2Title: "Systemy UI i interaktywny kunszt",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Przestrzeń, siatki i szybkość",
      gal3Sub: "Subgrid, animacje 60fps, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Nowoczesna matryca wyszukiwania: SEO, AIO, GEO, CEO i SXO",
      matrixSub: "Dokładne różnice między dyscyplinami wyszukiwania i konwersji oraz to, co optymalizujesz na stronach produkcyjnych.",
      thAcronym: "Skrót",
      thFullName: "Pełna nazwa",
      thSurface: "Środowisko",
      thOptimize: "Co optymalizujesz",
      thKpi: "Główny KPI",
      mxSeoOpt: "Higiena indeksowania, Core Web Vitals, hierarchia On-Page, Schema JSON-LD, klastry tematyczne i linki zwrotne.",
      mxSeoKpi: "Pozycje, kliknięcia, CTR",
      mxAioOpt: "Podsumowania Answer-First (40-60 słów) tuż pod nagłówkami H2, czyste listy HTML i dowody E-E-A-T.",
      mxAioKpi: "Cytowania w AI Overviews",
      mxGeoOpt: "Weryfikowalne metryki, tabele porównawcze HTML, Entity Schema (sameAs), boty AI i plik /llms.txt.",
      mxGeoKpi: "Udział cytowań w LLM",
      mxCeoOpt: "Systematyczne publikacje eksperckie (Pillar + Cluster + narzędzia interaktywne) wspierające SEO i GEO.",
      mxCeoKpi: "Autorytet tematyczny",
      mxSxoOpt: "Ładowanie poniżej 1.8s, przejrzyste UI mobilne, lekkie formularze i czytelna hierarchia wizualna.",
      mxSxoKpi: "Współczynnik konwersji (%)",

      /* Encyclopedia */
      glossaryTitle: "Kompletna encyklopedia: 660 pojęć rzemiosła i stacku",
      glossarySub: "Przeszukuj 660 realnych pojęć z projektowania graficznego, Next.js App Router, GSAP, Tailwind v4, Three.js, systemów projektowych Big Tech, Supabase RLS, Stripe i SEO/AIO/GEO.",
      searchPlaceholder: "Szukaj 660 pojęć: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "OPANOWANE",
      loadMore: "Załaduj więcej pojęć",
      showAll: "Pokaż wszystkie 660",
      practiceTag: "W PRAKTYCE / AI:",
      emptyTerms: "Nie znaleziono pasujących pojęć dla",

      /* FAQs */
      faqTitle: "Częste pytania",
      faq1Q: "Czy muszę umieć kodować, aby korzystać z Plinta?",
      faq1A: "Nie. Każde pojęcie, laboratorium wizualne i 5-krokowy prompt napisano z myślą o nowoczesnych projektantach kierujących narzędziami AI (Antigravity, Claude, Cursor, Lovable, Bolt), aby wdrażać strony produkcyjne bez ręcznego kodowania.",
      faq2Q: "Czy Plinta jest w 100% darmowy i open source?",
      faq2A: "Tak. Projekt udostępniono na licencji MIT, bez żadnych płatnych barier, logowania ani kluczy API. Wszystko, czego uczą drogie kursy, jest tu otwarcie udokumentowane.",
      faq3Q: "Dlaczego same prompty AI pozostają po angielsku?",
      faq3A: "Nawet gdy przeglądasz interfejs w jednym z 14 języków, utrzymanie szablonów promptów w precyzyjnym angielskim gwarantuje, że modele kodujące AI wykonają specyfikacje CSS, WCAG, SEO i bezpieczeństwa z najwyższą dokładnością.",
      faq4Q: "Jak działa personalizator w Prompt Studio?",
      faq4A: "Otwórz stronę Prompty AI, wpisz raz nazwę projektu, branżę, grupę docelową oraz klimat wizualny, a wszystkie 30 planów zaktualizuje się na żywo do skopiowania jednym kliknięciem.",
      faq5Q: "Czy Launch Gate zapisuje moje postępy?",
      faq5A: "Tak. Twoja lista kontrolna, opanowane pojęcia, zadania z planu nauki, motyw oraz język są zapisywane lokalnie w przeglądarce przez localStorage bez żadnego śledzenia kont.",
      faq6Q: "Czy mogę używać tych promptów z Reactem, Next.js lub czystym HTML?",
      faq6A: "Tak. Każdy krok skupia się na uniwersalnym rzemiośle webowym: tokenach, koncentrycznym układzie, Core Web Vitals, dostępności, powiązanej Schemie i nagłówkach HTTP w dowolnym stacku.",

      /* Resources & Footer */
      resourcesTitle: "36 oficjalne dokumentacje, systemy projektowe i otwarte standardy",
      resourcesSub: "Dokumentacja źródłowa od Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare i W3C.",
      supportTitle: "Twórz i publikuj lepsze strony za darmo",
      supportDesc: "Otwarta edukacja wizualna dla nowoczesnych projektantów stron AI. Przejrzyj wszystkie 30 promptów produkcyjnych, realizuj 7-etapowy plan lub zostaw gwiazdkę na GitHubie.",
      btnGithubRepo: "Repozytorium GitHub",
      footerResources: "Zasoby",
      footerProject: "Projekt",
      footerFaq: "Częste pytania",
      footerTag: "Otwarty przewodnik wizualny w 14 językach dla nowoczesnych projektantów stron AI",
      footerLegal: "Licencja MIT · Zero śledzenia · Zero płatnych barier",

      /* Roadmap & 404 */
      roadmapTitle: "7-etapowy program mistrzowski krok po kroku",
      roadmapLead: "Podążaj za precyzyjną ścieżką nauki stworzoną dla nowoczesnych projektantów AI, którzy dowożą kompletne projekty produkcyjne bez ręcznego pisania kodu.",
      progressPlan: "POSTĘP PROGRAMU",
      errTitle: "HTTP 404: Strona poza siatką",
      errDesc: "Ten adres URL nie istnieje. Czysta architektura produkcyjna zwraca prawdziwy status 404 z natychmiastową spójnością motywu i czytelnym powrotem do serwisu.",
      errBack: "Wróć do Plinta",

      nonBgNotice: "Interfejs, laboratoria wizualne, Launch Gate, pytania FAQ, tytuły i opisy promptów oraz zarys planu nauki są przetłumaczone na język polski. Techniczne szablony promptów i szczegółowe definicje 660 pojęć pozostają w standardowym międzynarodowym języku angielskim dla maksymalnej precyzji modeli AI.",

      auditBefore: [
        { k: "theme-fouc", d: "Biały błysk przy zmianie stron w trybie ciemnym", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "Poziomy pasek przewijania (+28px) przy szerokości 390px", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Główny obraz Hero używa loading='lazy' (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Kontrast stonowanego podpisu wynosi 3.2:1 (wymagane 4.5:1)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "Brak konfiguracji nagłówków bezpieczeństwa CSP lub HSTS", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Skrypt startowy w head + synchronizacja bfcache aktywne", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "Zero przepełnień dla 1440 / 768 / 390 / 320px", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + preload WOFF2 (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Wszystkie teksty i ciemne tła >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options i nosniff gotowe", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "Skrypt Zero-FOUC jasny/ciemny w <head> + synchronizacja pageshow dla bfcache",
        g2: "Zdyscyplinowane tokeny kolorów 60-30-10 i koncentryczne zaokrąglenia",
        g3: "Zero poziomego przewijania przy 390px i 320px + cele dotyku 44px",
        g4: "Kontrast WCAG 2.2 AA (>= 4.5:1) i widoczne obrysy :focus-visible",
        g5: "Główny obraz LCP ma fetchpriority='high' (nigdy lazy-load)",
        g6: "Jawne width/height na obrazach + dopasowane metrycznie fonty zastępcze (CLS 0)",
        g7: "Przejścia wyłącznie na GPU (transform/opacity) + prefers-reduced-motion",
        g8: "Lokalnie hostowane podzbiory fontów WOFF2 + odroczone skrypty JS (defer)",
        g9: "Unikalne <title>, <meta description>, canonical i Open Graph 1200x630",
        g10: "Powiązany schemat JSON-LD @graph (Organization + WebSite + FAQ)",
        g11: "Podsumowania Answer-First 40-60 słów pod H2 + semantyczne tabele porównawcze HTML",
        g12: "robots.txt (skonfigurowane boty wyszukiwania AI), sitemap.xml i /llms.txt",
        g13: "Nagłówki bezpieczeństwa HTTP (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Spójna wizualnie strona 404 + przetestowany formularz z antyspamowym honeypotem",
        g15: "Zero wyciekających kluczy API/.env i czysty plik .gitignore",
        g16: "Zweryfikowany HTTPS SSL, analityka szanująca prywatność i zgłoszenie do Search Console"
      },

      prompts: {
        p01: {
          title: "Budowa flagowej strony krok po kroku (poziom nagród projektowych)",
          why: "Przejrzysty 5-etapowy plan prowadzący każdego agenta kodującego AI od pustego folderu do spójnej strony o jakości galeryjnej bez szablonowych klisz."
        },
        p02: {
          title: "Nastrojowa sekcja Hero z oprawionym podglądem na żywo",
          why: "Projektuje niezapomniany pierwszy ekran łączący subtelnie teksturowany gradient horyzontu, wyważoną typografię, pływającą nawigację i interaktywny podgląd."
        },
        p03: {
          title: "Niezawodna architektura motywu Jasny i Ciemny (zero mignięć przy przejściach)",
          why: "Trwale eliminuje migotanie motywu przy przełączaniu podstron, w pamięci Wstecz/Dalej (bfcache) oraz niespójności w diagramach SVG."
        },
        p04: {
          title: "Charakterystyczna monumentalna stopka z nastrojową poświatą",
          why: "Zmienia dół strony w wyraziste redakcyjne zamknięcie z czytelną nawigacją, wezwaniem do działania i pełnoszerokościowym znakiem typograficznym."
        },
        p05: {
          title: "Naprzemienne sekcje karta-w-karcie z interaktywnymi wizualizacjami",
          why: "Zastępuje nudne ściany tekstu naprzemiennymi układami 50/50 mieszczącymi interaktywne mini-interfejsy, przełączniki i koncentryczne ramki."
        },
        p06: {
          title: "Dotykowe mikrointerakcje 60fps i choreografia przewijania GPU",
          why: "Nadaje przyciskom, zakładkom, popoverom i sekcjom sprzętową responsywność wyłącznie na warstwach GPU z pełnym wsparciem dla ograniczonego ruchu."
        },
        p07: {
          title: "Interaktywny moduł dowodowy Przed vs. Po",
          why: "Buduje krystalicznie czysty blok porównawczy (rozgałęziający jeden problem na wynik Amatorski vs. Dopracowany), który natychmiast przekonuje klientów."
        },
        p08: {
          title: "Interaktywny plac zabaw na żywo / mikronarzędzie bez rejestracji",
          why: "Tworzy natychmiast działający widżet (kalkulator, konfigurator lub wizualizator), który wyraźnie podnosi zaangażowanie i przyciąga naturalne linki."
        },
        p09: {
          title: "Przebudowa Core Web Vitals: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "Systematycznie optymalizuje szybkość ładowania, responsywność i stabilność układu, aby osiągać 95-100 punktów w Lighthouse Mobile."
        },
        p10: {
          title: "Pipeline płynnej typografii i lokalnych podzbiorów fontów WOFF2",
          why: "Konfiguruje ostrą, płynną typografię z lokalnymi plikami WOFF2, metrycznie dopasowanymi fontami zastępczymi i naturalnym rytmem czytania."
        },
        p11: {
          title: "Responsywny pipeline mediów (AVIF/WebP, srcset, plakaty wideo)",
          why: "Eliminuje ciężkie kilkumegabajtowe pliki dzięki nowoczesnemu dostarczaniu AVIF/WebP, responsywnym szerokościom srcset i lekkim plakatom wideo."
        },
        p12: {
          title: "Dieta kodu produkcyjnego i usunięcie zbędnych zależności",
          why: "Usuwa nieużywany CSS, ciężkie zewnętrzne biblioteki i nadmiarowe kontenery DOM, aby frontend był lekki, szybki i łatwy w utrzymaniu."
        },
        p13: {
          title: "Precyzyjne dopracowanie układu mobilnego dla 390px i 320px",
          why: "Gwarantuje, że każda sekcja, tabela, nagłówek i okno modalne działa naturalnie na smartfonach 390px i 320px bez poziomego przycinania."
        },
        p14: {
          title: "Pełna dostępność WCAG 2.2 AA i obsługa klawiatury",
          why: "Utwardza kontrast, nawigację klawiaturą, stany ARIA, zarządzanie fokusem i semantyczne punkty orientacyjne dla bezbłędnej zgodności z WCAG 2.2 AA."
        },
        p15: {
          title: "Skuteczne teksty sprzedażowe i lejek bez tarcia (CRO)",
          why: "Usuwa puste frazesy AI, wyostrza jasność oferty, porządkuje hierarchię CTA i eliminuje zbędne tarcie w formularzach kontaktowych."
        },
        p16: {
          title: "Kompletne stany brzegowe: szkielety ładowania, puste wyniki, błędy i 404",
          why: "Dopieszcza każdy stan praktyczny, w tym szkielety ładowania, puste wyniki wyszukiwania, komunikaty błędów i spójną stronę 404."
        },
        p17: {
          title: "Pełne techniczne SEO, metatagi, Open Graph i mapa strony",
          why: "Konfiguruje czyste indeksowanie, unikalne tytuły i opisy, linki kanoniczne, karty społecznościowe 1200x630, robots.txt i mapy XML."
        },
        p18: {
          title: "Architektura połączonej Schema JSON-LD (@graph) dla encji",
          why: "Buduje jeden czysty, powiązany graf Schema.org JSON-LD łączący markę, stronę, usługi lub produkty i FAQ bez błędów walidacji."
        },
        p19: {
          title: "Architektura GEO i AIO pod cytowania w wyszukiwarkach AI",
          why: "Porządkuje nagłówki, podsumowania Answer-First, semantyczne tabele porównawcze, uprawnienia crawlerów i /llms.txt, by silniki AI dokładnie cytowały markę."
        },
        p20: {
          title: "Czysty system wielojęzyczny (i18n) z natychmiastowym przełączaniem",
          why: "Spina uporządkowany słownik interfejsu z wyborem flag, zapisanym językiem, natychmiastową aktualizacją DOM i brakiem nieprzetłumaczonych resztek."
        },
        p21: {
          title: "Produkcyjne nagłówki bezpieczeństwa i reguły cache (Vercel / Cloudflare)",
          why: "Generuje gotowe do wdrożenia nagłówki bezpieczeństwa HTTP i reguły niezmiennego cache na brzegu sieci dla Vercel, Cloudflare Pages lub Netlify."
        },
        p22: {
          title: "Produkcyjny formularz kontaktowy (walidacja, antyspam, dostarczanie)",
          why: "Łączy statyczny lub full-stackowy formularz z dostępną walidacją, ochroną antyspamową honeypot, bezserwerową wysyłką e-mail i czytelnym potwierdzeniem."
        },
        p23: {
          title: "Bezwzględny audyt przedpremierowy i natychmiastowa seria poprawek",
          why: "Zmusza AI do porzucenia uprzejmości, przejrzenia każdego pliku pod kątem realnych wad produkcyjnych, uszeregowania błędów i naprawy ich w jednym przejściu."
        },
        p24: {
          title: "Wdrożenie na żywo, DNS własnej domeny, analityka i przekazanie klientowi",
          why: "Tworzy pewną procedurę startową obejmującą wdrożenie Git -> Vercel/Cloudflare, DNS/SSL, analitykę dbającą o prywatność i instrukcję dla klienta."
        },
        p25: {
          title: "Architektura produkcyjna Next.js App Router + Tailwind CSS v4",
          why: "Podąża za oficjalną architekturą Next.js 15/16 i Tailwind v4: domyślne RSC, minimalne komponenty klienckie, next/font, next/image, Metadata API i dynamiczne karty next/og."
        },
        p26: {
          title: "Darmowy pakiet GSAP (ScrollTrigger + SplitText + Flip) i choreografia Lenis",
          why: "Układa animacje klasy studyjnej ScrollTrigger, SplitText i Flip zsynchronizowane z Lenis, pilnując gsap.context(), matchMedia() i zasad reduced-motion."
        },
        p27: {
          title: "Hero 3D w Three.js / React Three Fiber (Draco, KTX2 i zero wycieków VRAM)",
          why: "Dostarcza płynny, lekki interaktywny obiekt 3D z kompresją Draco + KTX2, limitem pixel ratio, renderowaniem na żądanie, pełnym dispose() i fallbackiem WebP."
        },
        p28: {
          title: "Supabase Postgres RLS + idempotentne webhooki Stripe i wysyłka Resend",
          why: "Utwardza uwierzytelnianie SaaS, Row Level Security w Postgresie, zweryfikowane idempotentne webhooki rozliczeniowe Stripe oraz uwierzytelnione e-maile transakcyjne."
        },
        p29: {
          title: "Szlif rzemieślniczy standardu Big Tech (C.R.A.P., siatka 8px i przypadki brzegowe)",
          why: "Wdrażają dojrzałe standardy znane z Apple HIG, Stripe i Linear: rygorystyczne odstępy 4/8px, zasady C.R.A.P., warstwowe cienie i testy skrajnych przypadków."
        },
        p30: {
          title: "Testy E2E Playwright, regresja wizualna i pipeline CI/CD GitHub Actions",
          why: "Konfiguruje automatyczne testy end-to-end w Playwright, zrzuty regresji wizualnej dla wielu ekranów i bramkę jakości GitHub Actions przed wdrożeniem."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "Tydzień 1 do 2",
          title: "Podstawy Rzemiosła Wizualnego i Projektowania Graficznego",
          summary: "Zanim zaczniesz gonić za sztuczkami programów lub chwilowymi trendami, opanuj pięć ponadczasowych filarów: typografię, hierarchię, systemy siatek, kolor i negatywną przestrzeń. Rządzą one plakatami, identyfikacją marek, aplikacjami i stronami WWW."
        },
        "phase-2": {
          weeks: "Tydzień 3 do 4",
          title: "Rzemiosło UI, Auto Layout, Komponenty i Design Systemy",
          summary: "Przejdź od statycznych obrazków do systematycznego projektowania interfejsów. Opanuj siatkę przestrzenną 8px, tokeny projektowe, stany interaktywne komponentów oraz weryfikację kontrastu WCAG."
        },
        "phase-3": {
          weeks: "Tydzień 5 do 6",
          title: "Psychologia UX, Architektura Informacji i Testy Użyteczności",
          summary: "To oddziela dekoratorów od wysoko cenionych projektantów produktów. Poznaj psychologię decyzji użytkowników, ścieżki bez tarcia, audyty heurystyczne oraz prawdziwe testy użyteczności."
        },
        "phase-4": {
          weeks: "Tydzień 7 do 8",
          title: "Architektura Web, Swoboda w HTML/CSS, Ruch i Wydajność",
          summary: "Nawet jeśli specjalizujesz się w projekcie wizualnym, zrozumienie semantycznego HTML, CSS Box Model, Grid/Flexbox, płynnej typografii clamp() i Core Web Vitals zwielokrotnia Twoje rzemiosło i wartość rynkową."
        },
        "phase-5": {
          weeks: "Tydzień 9 do 10",
          title: "Pełne Opanowanie SEO: Techniczne, On-Page i Off-Page",
          summary: "Zrozum, jak wyszukiwarki skanują, renderują, indeksują i oceniają strony. Przepiękna witryna bez widoczności organicznej jest jak billboard ustawiony na środku pustyni."
        },
        "phase-6": {
          weeks: "Tydzień 11 do 12",
          title: "AIO, GEO, CEO / SXO i Starszy Proces Pracy z Klientem",
          summary: "Połącz wszystkie umiejętności w najbardziej poszukiwaną dziś kompetencję: budowanie stron i systemów treści, które zdobywają pozycje w Google, cytowania w ChatGPT/Perplexity/Gemini oraz zamieniają ruch w przychód."
        },
        "phase-7": {
          weeks: "Tydzień 13 do 14",
          title: "Nowoczesny Projektant Stron AI (Bez Kodu): Od Briefu do Publikacji",
          summary: "Wszystko, czego potrzebujesz, aby samodzielnie dostarczać kompletne strony klasy agencyjnej za pomocą agentów AI bez ręcznego kodowania: specyfikacje DESIGN.md, procesy MCP, Git, Vercel/Cloudflare, DNS, formularze, analityka i przekazanie klientowi."
        }
      }
    },

    tr: {
      /* Navigation & Common */
      skipLink: "İçeriğe geç",
      navAtlas: "Plinta",
      navGodMode: "God-Mode Rehberi",
      navTools: "Araçlar (47)",
      navArticles: "Makaleler",
      navHistory: "Tarih",
      catArtSketch: "Sanat ve Eskiz",
      catArch: "Mimari ve Tarih",
      catBackend: "Backend ve Sistemler",
      catDevops: "Güvenlik, Git ve DevOps",
      catAiEng: "AI Müh ve Kıdemli",
      eli5Tag: "BUNU ŞÖYLE DÜŞÜN:",
      lvlLabel: "SEVİYE:",
      lvlAll: "Tüm Seviyeler",
      lvlNewbie: "Başlangıç",
      lvlJunior: "Junior",
      lvlSenior: "Senior",
      navLabs: "Görsel Laboratuvarlar",
      navAiPrompts: "AI İstemleri",
      navLaunchGate: "Launch Gate",
      navSearch: "SEO / AIO / GEO",
      navGlossary: "Sözlük (660)",
      navRoadmap: "Yol Haritası",
      themeTitle: "Koyu / Açık Temayı Değiştir",
      chooseLangLabel: "Dil Seçin",
      menuLabel: "Menü",

      /* Hero */
      heroBadgeNew: "YENİ",
      heroPill: "30 Adım Adım Prodüksiyon Web Sitesi İstemi ->",
      heroTitle: "AI web tasarımcıları için görsel zanaat atlası",
      heroLead: "Elle kod yazmadan grafik tasarım, Next.js, GSAP, Tailwind v4, Three.js, UI/UX, Core Web Vitals, Supabase/Stripe güvenliği ve SEO/AIO/GEO alanlarında 660 gerçek terime hakim olun.",
      heroCopyPill: "$ 1 Satırlık Prodüksiyon Ana Şartnamesini Kopyala",
      ctaLabs: "9 Görsel Laboratuvarı Aç",
      ctaPrompts: "30 Prodüksiyon İstemi",
      ctaRoadmap: "Adım Adım Plan",
      ctaGlossary: "Sözlüğe Dön (660)",
      copiedShort: "Kopyalandı!",

      /* Hero Showcase */
      scTabTokens: "60-30-10 Tokenlar",
      scTabChecks: "Tarayıcı Öz Kontrolü",
      scTabVitals: "Core Web Vitals",
      scTabGeo: "SEO / AIO / GEO",
      scStatusReady: "PRODÜKSİYONA HAZIR",
      scTokTitle: "Mineral Kağıt + Eş Merkezli Derinlik",
      scTokDesc: "Disiplinli %60 sakin zemin, %30 yükseltilmiş kart yüzeyleri ve %10 parlak kobalt vurgu, sitelere hem Açık hem Koyu temada dengeli bir ağırlık kazandırır.",
      sw60: "%60 Zemin",
      sw30: "%30 Yüzey",
      sw10: "%10",
      scKpiContrast: "Kontrast",
      scKpiRadii: "Köşe Yarıçapları",
      scKpiConcentric: "Eş Merkezli",
      scKpiTheme: "Tema",
      scKpiZeroFouc: "Sıfır FOUC",
      scChkTitle: "Yayına Almadan Önce Her Ekranı Doğrulayın",
      scChkDesc: "İyi AI yönlendirmesi 1440px masaüstünde bitmez. 768px tablet, 390px mobil, dokunma hedefi boyutu, odak halkaları ve Geri/İleri gezinmesinde tema sürekliliğini kontrol edin.",
      scChk1Desc: "Tüm bölümlerde 0px yatay taşma",
      scChk2Desc: "Tüm düğmeler ve bağlantılar >= 44x44px",
      scChk3Desc: "Yenilemede veya Geri tuşunda sıfır parlama",
      scVitTitle: "2 Saniyenin Altında Hız ve Sıfır Düzen Kayması",
      scVitDesc: "Kritik WOFF2 alt kümelerini önceden yükleyin, ana LCP medyasına fetchpriority=\"high\" verin, görsellerde width/height kilitleyin ve yalnızca GPU özelliklerini canlandırın.",
      scVitClsNote: "Sıfır Kayma",
      scGeoTitle: "Google'da Sıralanın ve AI Arama Alıntıları Kazanın",
      scGeoDesc: "Açıklayıcı H2 başlıklarının altındaki 40-60 kelimelik Answer-First özetlerini semantik karşılaştırma tabloları, bağlı JSON-LD @graph varlıkları, bot kuralları ve /llms.txt ile birleştirin.",
      scGeoSchema: "Şema",
      scGeoConnected: "Bağlı",
      scGeoBots: "GEO Botları",
      scGeoOpen: "Açık",
      scGeoIndex: "Dizin",
      scGeoAiReady: "AI-Hazır",

      /* 5-Number Cheat Sheet */
      cheat1Label: "Okunabilir Metin Kuralı",
      cheat1Rule: "En az 16px metin, 1.55-1.65 satır yüksekliği, satır başına en fazla 65 karakter.",
      cheat2Label: "WCAG Kontrast Tabanı",
      cheat2Rule: "Normal metin 4.5:1 kontrastı sağlar; büyük başlıklar ve simgeler 3:1 sağlar.",
      cheat3Label: "Fitts Mobil Hedefi",
      cheat3Rule: "Mobilde her dokunma düğmesi, etiket ve gezinme bağlantısı en az 44px yüksekliğindedir.",
      cheat4Label: "GPU Ease-Out Hareket",
      cheat4Rule: "Yalnızca transform ve opacity değerlerini ease-out ile canlandırın; düzen kaymasını yasaklayın.",
      cheat5Label: "Prodüksiyon Hız Çıtası",
      cheat5Rule: "Hero hızlı yüklenir (LCP), kayma sıfırdır (CLS 0), tıklama anlıktır (INP <= 200ms).",

      /* Craft Stories */
      storiesTitle: "Sıradan AI çıktısı ile prodüksiyon zanaatı arasındaki farkı görün",
      storiesSub: "Disiplinli mühendisliğin görselliği, hızı ve dönüşümü nasıl dönüştürdüğünü incelemek için her karttaki etkileşimli anahtarlara tıklayın.",
      story1Title: "Gizli görsel ve tema hatalarını kullanıcılardan önce yakalayın",
      story1Desc: "Ham AI üretimleri sayfa geçişlerinde beyaz parlamalar, ince 390px taşmaları, geç yüklenen ana görseller ve zayıf kontrast bırakabilir. 1. Tur hataları ile Prodüksiyon Düzeltmesi arasında geçiş yapın.",
      storyAuditHead: "Tarayıcı ve Tema Kontrolleri",
      storyAuditBtnFix: "Prodüksiyon Düzeltmesini Çalıştır ->",
      storyAuditBtnRaw: "1. Tur Sorunlarını Göster",
      storyAuditR1: "1. Tur (Ham AI Çıktısı)",
      storyAuditR2: "2. Tur (Düzeltildi)",
      storyAuditSum1: "3 FAIL, 2 WARN",
      storyAuditSum2: "0 FAIL, 0 WARN",
      story2Title: "Hız ve görsel hiyerarşi gerçek dönüşümleri katlar",
      story2Desc: "Largest Contentful Paint süresinden kazanılan her saniye ve giderilen her düzen sıçraması mobilde elde tutmayı artırır. Ağır bir şablonu yalın bir prodüksiyon yapısıyla karşılaştırın.",
      storyPerfBtnUnopt: "Optimize Edilmemiş Şablonla Karşılaştır",
      storyPerfBtnOpt: "Prodüksiyon Optimizasyonunu Uygula ->",
      storyPerfHead: "Prodüksiyon Telemetrisi",
      storyPerfSub: "7 Günlük Mobil Saha Verisi",
      kpiLcpSpeed: "LCP Hızı",
      kpiClsShift: "CLS Kayması",
      kpiConversion: "Dönüşüm",
      dayMon: "Pzt", dayTue: "Sal", dayWed: "Çar", dayThu: "Per", dayFri: "Cum", daySat: "Cmt", daySun: "Paz",

      /* Prompt Fork Comparison */
      promptsTitle: "Aynı AI modeli. Tamamen farklı bir ürün.",
      promptsSub: "Keskin zanaat terminolojisi ve net adım adım talimatlar, daha ilk üretimde amatör şablonları ortadan kaldırır.",
      forkSharedLabel: "ORTAK HEDEF",
      forkSharedGoal: "Masaüstünde ve 390px mobilde ayırt edici görünen, kusursuz koyu moda sahip, hem Google hem de AI aramalarda sıralanan hızlı ve yüksek dönüşümlü bir SaaS veya stüdyo sitesi kurmak.",
      forkBadPill: "Belirsiz 1 Satırlık İstem",
      forkBadQuote: "\"Animasyonlu, koyu modlu ve SEO'lu havalı modern bir web sitesi yap.\"",
      forkBad1: "Ortalanmış sıradan metinlerin arkasında varsayılan mor-çivit gradyanı",
      forkBad2: "İçi boş moda sözcüklerle dolu 3 eşit simge kutusu",
      forkBad3: "Koyu modda sayfalar arasında gezinirken beyaz ekran parlaması",
      forkBad4: "390px mobilde yatay taşma + optimize edilmemiş 4MB görseller",
      forkBad5: "Eksik JSON-LD Şeması, OG kartları ve CSP başlıkları",
      forkWinPill: "Adım Adım Prodüksiyon İstemi",
      forkWinQuote: "\"Adım 1: 60-30-10 tokenlar + zero-FOUC head betiği. Adım 2: Atmosferik Hero + clamp(). Adım 3: 390px ve 44px dokunma hedefleri. Adım 4: LCP < 1.8s, WCAG AA, JSON-LD @graph ve CSP başlıkları.\"",
      forkWin1: "Galeri kalitesinde mineral veya obsidyen yüzey hiyerarşisi",
      forkWin2: "Eş merkezli çerçeveleme, ince film greni ve dokunsal 60fps tepki",
      forkWin3: "Zero-FOUC tema + Geri/İleri önbellek tutarlılığı",
      forkWin4: "1.1s LCP, 0.00 CLS, doğrulanmış WCAG 2.2 AA kontrastı",
      forkWin5: "Eksiksiz SEO/AIO/GEO + Vercel/Cloudflare güvenlik başlıkları",

      /* Disciplines */
      catAll: "Tümü (660)",
      catFrameworks: "Next.js / GSAP / 3D",
      catGraphic: "Grafik Tasarım",
      catWeb: "Web ve Hareket",
      catUiux: "UI / UX ve CRO",
      catSeo: "Teknik SEO",
      catAiSearch: "AIO / GEO / CEO",
      catAiWork: "Prodüksiyon ve Güvenlik",
      catIcm: "Workspace / ICM",
      descGraphic: "Tipografi, kerning, CMYK/RGB/Pantone, baskı taşma payı, vektör vs. raster, film greni ve optik çerçeveleme.",
      descWeb: "Box Model, Subgrid, Container Queries, OKLCH, kaydırma odaklı animasyonlar, View Transitions ve Zero-FOUC.",
      descUiux: "Gestalt psikolojisi, Fitts ve Hick yasaları, WCAG 2.2 AA, Optimistic UI, iskelet yükleyiciler ve yüksek dönüşümlü formlar.",
      descSeo: "Tarama/Dizin hijyeni, arama niyeti, konu kümeleri, bağlı Schema JSON-LD @graph ve Core Web Vitals.",
      descAiSearch: "AI Overviews, ChatGPT ve Perplexity alıntıları, OAI-SearchBot erişimi, varlık tutarlılığı, llms.txt ve SXO.",
      descAiWork: "CSP ve HSTS güvenlik başlıkları, Brotli/Edge CDN önbellekleme, Vercel/Cloudflare DNS, GDPR uyumlu analitik ve teslim.",

      /* 9 Visual Labs */
      labsTitle: "9 Etkileşimli Görsel Laboratuvar",
      labsSub: "Her diyagram web ve baskı standartlarına matematiksel olarak birebir sadıktır. Zanaatı canlı deneyimlemek için sürgüleri kaydırın ve ön ayarları değiştirin.",
      tab1: "Tipografi ve Baskı",
      tab2: "Box Model ve Izgara",
      tab3: "60-30-10 ve WCAG",
      tab4: "Gestalt ve Tokenlar",
      tab5: "Arama ve CWV",
      tab6: "Flexbox vs. Grid",
      tab7: "Hareket Eğrileri",
      tab8: "Hiyerarşi ve CRO",
      tab9: "OKLCH Üretici",
      lab1SampleHead: "Tipografi Zanaatı ve Ritim",
      lab1SampleBody: "İdeal gövde satır uzunluğu (Measure), 1.55 ile 1.65 satır yüksekliğiyle 55 ila 75 karakter (ch) arasında kalır. Büyük vitrin başlıkları -0.02em ile -0.04em harf aralığıyla derli toplu görünür.",
      lab1Size: "Başlık Boyutu",
      lab1Tracking: "Harf Aralığı (letter-spacing)",
      lab1Leading: "Satır Yüksekliği (line-height)",
      lab1Measure: "Satır Genişliği (Measure)",
      lab1Print1: "Logoları ve metni yeşil güvenli alanın içinde tutun.",
      lab1Print2: "Arka planları dış 3mm taşma payına (bleed) kadar uzatın.",
      lab2Sizing: "box-sizing (tam geometriyi karşılaştır)",
      lab2Width: "Tanımlanan genişlik",
      lab2Padding: "İç Boşluk (Padding)",
      lab2Border: "Kenarlık (Border)",
      lab2Margin: "Dış Boşluk (Margin)",
      lab3PreviewTitle: "60-30-10 Dengesi ve Canlı WCAG Kontrastı",
      lab3PreviewDesc: "Gövde metni (16px) >= 4.5:1 kontrast gerektirir (WCAG AA). Vurgu rengini yalnızca birincil CTA'lara ayırın.",
      lab3Cta: "%10 Vurgu CTA",
      lab3Ratio: "KONTRAST ORANI",
      lab3Presets: "60-30-10 Palet Ön Ayarları",
      lab3Preset1: "Mineral Kobalt",
      lab3Preset2: "Koyu Obsidyen",
      lab3Preset3: "Botanik",
      lab3Preset4: "Sinyal Mercan",
      lab3Ink: "Metin / Mürekkep HEX",
      lab3Bg: "Arka Plan HEX",
      lab4Prox: "Yakınlık",
      lab4ProxD: "Her şeyi ağır kutulara hapsetmeden yalnızca boşluk kullanımı öğeleri temiz biçimde gruplar.",
      lab4Sim: "Benzerlik",
      lab4SimD: "Eşleşen renk ve biçim, ortak işlevi veya durumu anında belli eder.",
      lab4Clos: "Tamamlama (Kanizsa)",
      lab4ClosD: "Beyin, kesintisiz bir dış çizgi çizilmemiş olsa bile bütün bir şekil algılar.",
      lab4Cont: "Süreklilik",
      lab4ContD: "Gözler, yerleşimler ve grafikler boyunca akıcı görsel akış çizgilerini doğal olarak izler.",
      lab4Fig: "Şekil / Zemin",
      lab4FigD: "Güçlü ton ayrımı, pencereleri ve birincil kartları net biçimde öne çıkarır.",
      lab4Com: "Ortak Bölge",
      lab4ComD: "Hafif bir arka plan tonu, öğeleri kalın kenarlıklardan daha hızlı gruplar.",
      lab4Tokens: "3 Katmanlı Design Token Kaskadı",
      lab4Fitts: "Fitts Yasası (Dokunma Hedefi)",
      lab5Info: "Bilgi Amaçlı Sorgu",
      lab5Comm: "Ticari Karşılaştırma",
      lab5Trans: "Yerel / Hemen Satın Al",
      lab5SeoH: "Organik Sıralama",
      lab5AioH: "AI Overviews",
      lab5GeoH: "LLM Alıntıları",
      lab5CeoH: "UX ve Dönüşüm",
      lab5CwvTitle: "Core Web Vitals (Kesin Eşikler)",
      lab5Lcp: "LCP (Yükleme)",
      lab5Inp: "INP (Tepkisellik)",
      lab5Cls: "CLS (Görsel Kararlılık)",
      lab6Title: "1D Flexbox vs. 2D CSS Grid",
      lab6Desc: "Tek eksenli çubuklar ve düğme satırları için Flexbox; 2D Bento yerleşimleri ve sayfa mimarisi için CSS Grid kullanın.",
      lab6Between: "Flex: Aralıklı",
      lab6Wrap: "Flex: Alt Satıra Geç",
      lab6Bento: "Grid: 7/5 Bento",
      lab6Col3: "Grid: 3 Sütun",
      lab6Gap: "Kapsayıcı Boşluğu (Gap)",
      lab7Linear: "Doğrusal (Robotik: UI için kaçının)",
      lab7EaseIn: "Ease-In (Tıklamada ağır hissedilir)",
      lab7EaseOut: "Ease-Out (Keskin UI standardı)",
      lab7Spring: "Dokunsal Yay Aşımı",
      lab7Title: "Ease-Out'un Neden Her UI'da Kazandığını Hissedin",
      lab7Desc: "4 diskin tamamı aynı milisaniyede varışa ulaşır, ancak Ease-Out 1. karede tepki verdiği için anlık hissettirir.",
      lab7Dur: "Geçiş Süresi",
      lab7Btn: "Yarışı Başlat (Eğrileri Karşılaştır)",
      lab8BeforeBtn: "Önce: Eşit Ağırlıklı Karmaşa",
      lab8AfterBtn: "Sonra: Von Restorff Hiyerarşisi",
      lab8Sub: "Aynı metin ve fiyatlandırma: yalnızca görsel hiyerarşi değişir.",
      lab8Rec: "Önerilen",
      lab8NoteBefore: "ÖNCE: Eşit ağırlıklar, yarışan kenarlıklar, sıfır odak noktası: ziyaretçiler tereddüt eder (Hick Yasası) ve çıkar.",
      lab8NoteAfter: "SONRA: Net ölçek kontrastı, Von Restorff odak kademesi, 60-30-10 vurgu disiplini ve taranabilir sonuçlar.",
      lab9Title: "OKLCH Açık ve Koyu Token Üreticisi",
      lab9Desc: "Algısal olarak dengelenmiş Açık kağıt, Koyu obsidyen ve canlı vurgu CSS tokenlarını anında üretmek için tek bir Hue açısını kaydırın.",
      lab9Hue: "Marka Hue Açısı (0-360°)",
      lab9Chroma: "Vurgu Doygunluğu (Chroma)",
      lab9Copy: "Açık ve Koyu CSS Tokenlarını Kopyala",
      lab9Copied: "CSS Tokenları Kopyalandı!",

      /* Launch Gate */
      gateTitle: "Etkileşimli Prodüksiyon Launch Gate",
      gateSub: "Sitenizin halihazırda geçtiği her mühendislik kapısını işaretleyin. Ardından YALNIZCA kalan eksiklerinizi düzelten otomatik adım adım AI istemini kopyalayın.",
      gateScoreLabel: "YAYIN PUANI",
      gateCopyFix: "İşaretlenmemiş Kapılar İçin AI Düzeltme İstemi Kopyala",
      gateReset: "Listeyi Sıfırla",
      gateReadyAll: "16/16 Yayına Hazır!",
      gateCopiedPrefix: "Düzeltme İstemi Kopyalandı!",
      gateRemainingTpl: "{done}/{total} Geçti · {left} kaldı",
      gateTrackVisual: "Görsel ve Tema",
      gateTrackSpeed: "Hız ve Vitals",
      gateTrackGeo: "SEO / AIO / GEO",
      gateTrackSec: "Güvenlik ve Yayın",

      /* Prompts Studio */
      bpTitle: "30 Prodüksiyona Hazır Web Sitesi İstemi",
      bpSub: "Etkileyici siteler, Next.js + Tailwind v4, ücretsiz GSAP + Lenis, Three.js 3D, Supabase RLS + Stripe, WCAG AA, GEO ve güvenlik başlıkları için tasarlanmış net 5 adımlı istemler.",
      bpViewAll: "Prompt Studio'yu Aç (Tümü 30 + Canlı Özelleştirici)",
      promptsPageTitle: "30 Prodüksiyon Web Sitesi AI İstemi",
      promptsPageLead: "Aşağıya proje bilgilerinizi bir kez girin, tüm 30 adım adım plan canlı güncellensin. Etkileyici yapılar, Next.js, GSAP, Three.js 3D, Supabase/Stripe, SEO/GEO ve Playwright CI kapsanır.",
      promptsSearchPh: "Adımlarda ara: Next.js, GSAP, Three.js, Supabase, Stripe, Playwright, LCP, GEO, CSP...",
      varProjectLabel: "[PROJECT] Ad",
      varNicheLabel: "[NICHE] Sektör",
      varAudienceLabel: "[AUDIENCE] Hedef Kitle",
      varMoodLabel: "[MOOD] Görsel Ton",
      varProjectPh: "örn. Atelier Solis",
      varNichePh: "örn. butik mimarlık stüdyosu",
      varAudiencePh: "örn. ev sahipleri ve kurucular",
      varMoodPh: "örn. mimari mineral kağıt + kobalt",
      pCatAll: "Tümü (30)",
      pCatBuild: "01. Etkileyici Kurulum",
      pCatCraft: "02. Etkileşim ve Hareket",
      pCatStack: "03. Next.js / GSAP / 3D",
      pCatSpeed: "04. Hız ve Vitals",
      pCatUx: "05. Mobil ve WCAG AA",
      pCatSeo: "06. SEO / AIO / GEO",
      pCatLaunch: "07. Prodüksiyon ve Yayın",
      promptLangNote: "İngilizce İstem (AI İçin Optimize Edilmiş)",
      copyBtn: "İstemi Kopyala",
      copiedBtn: "Kopyalandı!",
      emptyPrompts: "Şununla eşleşen istem şablonu bulunamadı:",

      /* Gallery */
      gal1Title: "Grafik Zanaat ve Renk Sistemleri",
      gal1Sub: "CMYK, Pantone, Taşma Payı, Optik Hiyerarşi",
      gal2Title: "UI Sistemleri ve Etkileşimli Zanaat",
      gal2Sub: "Design Tokens, OKLCH, WCAG AA",
      gal3Title: "Boşluk, Izgaralar ve Hız",
      gal3Sub: "Subgrid, 60fps Hareket, Core Web Vitals",

      /* Search Matrix */
      matrixTitle: "Modern Arama Matrisi: SEO, AIO, GEO, CEO ve SXO",
      matrixSub: "Arama ve dönüşüm disiplinleri arasındaki kesin farklar ve prodüksiyon sitelerde neleri optimize ettiğiniz.",
      thAcronym: "Kısaltma",
      thFullName: "Tam Adı",
      thSurface: "Yüzey",
      thOptimize: "Neyi Optimize Edersiniz",
      thKpi: "Temel KPI",
      mxSeoOpt: "Tarama/Dizin hijyeni, Core Web Vitals, sayfa içi hiyerarşi, Schema JSON-LD, konu kümeleri ve geri bağlantılar.",
      mxSeoKpi: "Sıralamalar, Tıklamalar, TO",
      mxAioOpt: "H2 başlıklarının hemen altında 40-60 kelimelik Answer-First özetleri, temiz HTML listeleri ve E-E-A-T kanıtları.",
      mxAioKpi: "AI Overview Alıntıları",
      mxGeoOpt: "Doğrulanabilir metrikler, HTML karşılaştırma tabloları, Entity Schema (sameAs), AI arama botları ve /llms.txt.",
      mxGeoKpi: "LLM Alıntı Payı",
      mxCeoOpt: "Hem SEO'yu hem GEO'yu besleyen sistematik uzman yayıncılık (Pillar + Cluster + etkileşimli araçlar).",
      mxCeoKpi: "Konusal Otorite",
      mxSxoOpt: "1.8s altı yükleme hızı, net mobil arayüz, sürtünmesiz formlar ve belirgin görsel hiyerarşi.",
      mxSxoKpi: "Dönüşüm Oranı (%)",

      /* Encyclopedia */
      glossaryTitle: "Eksiksiz Ansiklopedi: 660 Zanaat ve Teknoloji Terimi",
      glossarySub: "Grafik tasarım, Next.js App Router, GSAP, Tailwind v4, Three.js, Big-Tech tasarım sistemleri, Supabase RLS, Stripe ve SEO/AIO/GEO genelinde 660 gerçek kavramı arayın.",
      searchPlaceholder: "660 terim ara: Next.js, GSAP, SplitText, Tailwind v4, Three.js, RLS, OKLCH, GEO...",
      masteredLabel: "ÖĞRENİLDİ",
      loadMore: "Daha Fazla Terim Yükle",
      showAll: "Tüm 660 Terimi Göster",
      practiceTag: "PRATİKTE / AI:",
      emptyTerms: "Şunun için eşleşen terim bulunamadı:",

      /* FAQs */
      faqTitle: "Sıkça sorulan sorular",
      faq1Q: "Plinta'ı kullanmak için kod yazmam gerekir mi?",
      faq1A: "Hayır. Her terim, görsel laboratuvar ve 5 adımlı istem; elle kod yazmadan prodüksiyon web siteleri çıkarmak için AI araçlarını (Antigravity, Claude, Cursor, Lovable, Bolt) yöneten modern tasarımcılar için yazılmıştır.",
      faq2Q: "Plinta %100 ücretsiz ve açık kaynaklı mı?",
      faq2A: "Evet. Ödeme duvarı, giriş zorunluluğu veya API anahtarı olmadan MIT Lisansı ile yayınlanmıştır. Pahalı tasarım kurslarında öğretilen her şey burada açıkça belgelenmiştir.",
      faq3Q: "AI istemleri neden İngilizce kalıyor?",
      faq3A: "Arayüzü 14 dilden herhangi birinde kullansanız bile istem şablonlarını kesin teknik İngilizcede tutmak, AI kodlama modellerinin CSS, WCAG, SEO ve güvenlik şartnamelerini en yüksek doğrulukla uygulamasını sağlar.",
      faq4Q: "Prompt Studio özelleştiricisini nasıl kullanırım?",
      faq4A: "AI İstemleri sayfasını açın; Proje Adı, Sektör, Hedef Kitle ve Görsel Ton alanlarını bir kez doldurun; 30 prodüksiyon planının tamamı tek tıkla kopyalamak üzere canlı güncellensin.",
      faq5Q: "Launch Gate ilerlememi kaydediyor mu?",
      faq5A: "Evet. Kontrol listeniz, öğrendiğiniz terimler, yol haritası görevleriniz, tema seçiminiz ve diliniz hiçbir hesap takibi olmadan localStorage üzerinden tarayıcınızda yerel olarak saklanır.",
      faq6Q: "Bu istemleri React, Next.js veya düz HTML ile kullanabilir miyim?",
      faq6A: "Evet. Her adım; tokenlar, eş merkezli yerleşim, Core Web Vitals, erişilebilirlik, bağlı Schema ve HTTP güvenlik başlıkları gibi evrensel web mühendisliği zanaatına odaklanır.",

      /* Resources & Footer */
      resourcesTitle: "36 Resmi Dokümantasyon, Tasarım Sistemi ve Açık Standart",
      resourcesSub: "Apple, Google, Stripe, Shopify, Next.js, GSAP, Tailwind CSS, Three.js, Supabase, Vercel, Cloudflare ve W3C birincil kaynakları.",
      supportTitle: "Daha iyi siteleri ücretsiz kurun ve yayınlayın",
      supportDesc: "Modern AI web tasarımcıları için açık kaynaklı görsel zanaat eğitimi. 30 prodüksiyon istemini keşfedin, 7 aşamalı yol haritanızı izleyin veya GitHub'da yıldız verin.",
      btnGithubRepo: "GitHub Deposu",
      footerResources: "Kaynaklar",
      footerProject: "Proje",
      footerFaq: "Sıkça Sorulan Sorular",
      footerTag: "Modern AI Web Tasarımcıları İçin 14 Dilli Açık Görsel Başvuru Kaynağı",
      footerLegal: "MIT Lisansı · Sıfır Takip · Sıfır Ödeme Duvarı",

      /* Roadmap & 404 */
      roadmapTitle: "Adım Adım 7 Aşamalı Ustalık Müfredatı",
      roadmapLead: "Modern AI destekli tasarımcıların elle kodlama yapmadan eksiksiz prodüksiyon projeleri teslim etmesi için tasarlanmış kesin öğrenme sırasını izleyin.",
      progressPlan: "MÜFREDAT İLERLEMESİ",
      errTitle: "HTTP 404: Sayfa Izgara Dışında",
      errDesc: "Bu URL mevcut değil. Temiz bir prodüksiyon mimarisi anında tema uyumu ve siteye geri dönen net yollarla gerçek bir 404 durumu döndürür.",
      errBack: "Plinta'a Dön",

      nonBgNotice: "Arayüz, görsel laboratuvarlar, Launch Gate, SSS, istem başlıkları/açıklamaları ve yol haritası özeti Türkçeye çevrilmiştir. Teknik istem şablonları ve 660 terimin ayrıntılı tanımları, AI araçlarıyla en yüksek doğruluk için standart uluslararası İngilizce olarak kalır.",

      auditBefore: [
        { k: "theme-fouc", d: "Koyu modda sayfa değiştirirken beyaz parlama", s: "FAIL", c: "chip-fail" },
        { k: "mobile-390-overflow", d: "390px genişlikte yatay kaydırma çubuğu (+28px)", s: "FAIL", c: "chip-fail" },
        { k: "lcp-hero-lazy", d: "Hero görseli loading='lazy' kullanıyor (LCP 4.1s)", s: "FAIL", c: "chip-fail" },
        { k: "contrast-muted", d: "Soluk altyazı kontrastı 3.2:1 (4.5:1 gerekir)", s: "WARN", c: "chip-warn" },
        { k: "missing-headers", d: "CSP veya HSTS güvenlik başlığı yapılandırması yok", s: "WARN", c: "chip-warn" }
      ],
      auditAfter: [
        { k: "theme-fouc", d: "Head başlangıç betiği + bfcache eşitlemesi etkin", s: "PASS", c: "chip-pass" },
        { k: "mobile-390-overflow", d: "1440 / 768 / 390 / 320px boyunca sıfır taşma", s: "PASS", c: "chip-pass" },
        { k: "lcp-hero-lazy", d: "fetchpriority='high' + WOFF2 preload (LCP 1.2s)", s: "PASS", c: "chip-pass" },
        { k: "contrast-muted", d: "Tüm metinler ve koyu yüzeyler >= 6.4:1 AA/AAA", s: "PASS", c: "chip-pass" },
        { k: "security-headers", d: "CSP, HSTS, X-Frame-Options ve nosniff hazır", s: "PASS", c: "chip-pass" }
      ],

      gates: {
        g1: "<head> içinde Zero-FOUC Koyu/Açık başlangıç betiği + bfcache pageshow eşitlemesi",
        g2: "Disiplinli 60-30-10 renk tokenları ve eş merkezli köşe yarıçapları",
        g3: "390px ve 320px'te sıfır yatay taşma + 44px dokunma hedefleri",
        g4: "WCAG 2.2 AA kontrastı (>= 4.5:1) ve görünür :focus-visible halkaları",
        g5: "Hero LCP görselinde fetchpriority='high' var (asla lazy-load değil)",
        g6: "Tüm görsellerde açık width/height + metrik eşleşmeli font yedekleri (CLS 0)",
        g7: "Yalnızca GPU geçişleri (transform/opacity) + prefers-reduced-motion",
        g8: "Kendi sunucumuzdan alt kümeli WOFF2 fontlar + ertelenmiş (defer) JS betikleri",
        g9: "Benzersiz <title>, <meta description>, canonical ve 1200x630 Open Graph",
        g10: "Bağlı JSON-LD @graph şeması (Organization + WebSite + FAQ)",
        g11: "H2 altında 40-60 kelimelik Answer-First özetleri + semantik HTML karşılaştırma tabloları",
        g12: "robots.txt (AI arama botları ayarlı), sitemap.xml ve /llms.txt",
        g13: "HTTP Güvenlik Başlıkları (CSP, HSTS, X-Frame-Options, nosniff)",
        g14: "Markalı 404 sayfası + honeypot spam korumalı test edilmiş iletişim formu",
        g15: "Açığa çıkmış API anahtarı/.env dosyası yok ve temiz .gitignore",
        g16: "HTTPS SSL doğrulandı, gizlilik odaklı analitik ve Search Console gönderildi"
      },

      prompts: {
        p01: {
          title: "Adım Adım Amiral Gemisi Web Sitesi Kurulumu (Ödül Kalitesinde)",
          why: "Herhangi bir AI kodlama ajanını boş bir klasörden sıfır sıradan şablon karmaşasıyla tutarlı, galeri kalitesinde bir web sitesine götüren net 5 adımlı plan."
        },
        p02: {
          title: "Çerçeveli Canlı Önizlemeli Atmosferik Hero Bölümü",
          why: "İnce dokulu ufuk gradyanı, dengeli anıtsal tipografi, yüzen cam gezinme çubuğu ve etkileşimli bir önizleme çerçevesini birleştiren unutulmaz bir ilk ekran tasarlar."
        },
        p03: {
          title: "Sıfır Hatalı Açık ve Koyu Tema Mimarisi (Sayfa Geçişinde Parlama Yok)",
          why: "Çok sayfalı gezinmede, tarayıcı Geri/İleri önbelleğinde (bfcache) ve uyumsuz SVG diyagramlarında tema titremesini kalıcı olarak ortadan kaldırır."
        },
        p04: {
          title: "Atmosferik Parıltılı İmza Niteliğinde Anıtsal Alt Bilgi (Footer)",
          why: "Sitenin alt kısmını net gezinme, dönüşüm çağrısı ve tam genişlikte marka yazı logosuyla ikonik bir editoryal kapanış bandına dönüştürür."
        },
        p05: {
          title: "Etkileşimli Görsellerle Dönüşümlü Kart-İçinde-Kart Hikaye Bölümleri",
          why: "Sıkıcı metin bloklarını, etkileşimli mini arayüzler, canlı anahtarlar ve eş merkezli donanım düzeyinde çerçeveleme barındıran 50/50 bölünmüş kartlarla değiştirir."
        },
        p06: {
          title: "Dokunsal 60fps Mikro Etkileşimler ve GPU Kaydırma Koreografisi",
          why: "Azaltılmış hareket güvenliğini tam koruyarak düğmelere, sekmelere, açılır pencerelere ve kaydırma açılışlarına GPU katmanlarında donanım benzeri tepki katar."
        },
        p07: {
          title: "Etkileşimli Önce ve Sonra Kanıt Karşılaştırma Modülü",
          why: "Tek bir istemden veya sorundan Amatör vs. Cilalanmış çıktıya dallanan, alıcıları anında ikna eden kristal netliğinde bir görsel karşılaştırma bloğu oluşturur."
        },
        p08: {
          title: "Kayıt Gerektirmeyen Etkileşimli Canlı Deneme Alanı / Mikro Araç",
          why: "Etkileşimi ve geri bağlantıları önemli ölçüde artıran, anında geri bildirim veren (hesaplayıcı, yapılandırıcı veya canlı görselleştirici) bir bileşen kurar."
        },
        p09: {
          title: "Core Web Vitals Revizyonu: LCP < 1.8s, INP < 100ms, CLS 0.00",
          why: "95-100 Lighthouse Mobil puanlarına ulaşmak için yükleme hızını, etkileşimi ve düzen kararlılığını sistematik olarak optimize eder."
        },
        p10: {
          title: "Kendi Sunucumuzdan Alt Kümeli Tipografi ve Akışkan Ölçek Hattı",
          why: "Yerel alt kümeli WOFF2 fontlar, metrik eşleşmeli yedek fontlar ve zahmetsiz okuma ritmiyle keskin, akışkan tipografi yapılandırır."
        },
        p11: {
          title: "Duyarlı Medya Hattı (AVIF/WebP, srcset, Video Posterleri)",
          why: "Modern AVIF/WebP sunumu, duyarlı srcset genişlikleri ve hafif video posterleriyle çok megabaytlık aşırı medya yükünü ortadan kaldırır."
        },
        p12: {
          title: "Prodüksiyon Kod Diyeti ve Bağımlılık Temizliği",
          why: "Önyüzü yalın, hızlı ve bakımı kolay hale getirmek için kullanılmayan CSS'i, şişkin üçüncü taraf paketleri ve gereksiz DOM sarmalayıcılarını temizler."
        },
        p13: {
          title: "390px ve 320px Mobil Hassas Yerleşim Revizyonu",
          why: "Her bölümün, tablonun, üst bilginin ve pencerenin 390px ve 320px akıllı telefonlarda sıfır yatay kırpılmayla yerel gibi hissettirmesini sağlar."
        },
        p14: {
          title: "Eksiksiz WCAG 2.2 AA Erişilebilirlik ve Klavye Cilası",
          why: "WCAG 2.2 AA'yı sorunsuz geçmek için kontrastı, klavye gezinmesini, ARIA durumlarını, odak yönetimini ve semantik işaretleri güçlendirir."
        },
        p15: {
          title: "Yüksek Dönüşümlü Metin ve Sürtünmesiz Huni İyileştirmesi (CRO)",
          why: "Belirsiz AI klişelerini temizler, değer netliğini keskinleştirir, CTA hiyerarşisini optimize eder ve iletişim/kayıt formlarındaki sürtünmeyi kaldırır."
        },
        p16: {
          title: "Eksiksiz Uç Durumlar: Yükleme İskeletleri, Boş, Hata ve 404",
          why: "Ürünün asla yarım kalmış hissettirmemesi için yükleme iskeletleri, boş arama durumları, form hataları ve markalı bir 404 rotası dahil her uç durumu cilalar."
        },
        p17: {
          title: "Eksiksiz Teknik SEO, Meta Etiketleri, Open Graph ve Site Haritası Kurulumu",
          why: "Temiz teknik taranabilirlik, benzersiz başlık/açıklamalar, canonical bağlantılar, 1200x630 sosyal kartlar, robots.txt ve XML site haritalarını kurar."
        },
        p18: {
          title: "Bağlı Varlık JSON-LD Şeması (@graph) Mimarisi",
          why: "Marka varlığınızı, web sitenizi, hizmet/ürünlerinizi ve SSS'lerinizi sıfır doğrulama hatasıyla birbirine bağlayan temiz bir Schema.org JSON-LD @graph oluşturur."
        },
        p19: {
          title: "AI Arama Alıntıları İçin GEO ve AIO Mimarisi",
          why: "AI arama motorlarının markanızı doğru alıntılaması için başlıkları, Answer-First özetlerini, semantik tabloları, tarayıcı izinlerini ve /llms.txt dosyasını yapılandırır."
        },
        p20: {
          title: "Anında Geçişli Temiz Çok Dilli (i18n) Sistem",
          why: "Bayrak seçicili, kalıcı yerel ayarlı, anlık DOM güncellemeli ve sıfır yarım çevrilmiş kalıntıya sahip düzenli bir çok dilli arayüz sözlüğü kurar."
        },
        p21: {
          title: "Prodüksiyon Güvenlik Başlıkları ve Önbellekleme Ayarı (Vercel / Cloudflare)",
          why: "Vercel, Cloudflare Pages veya Netlify için kullanıma hazır prodüksiyon HTTP güvenlik başlıkları ve değişmez uç önbellek kuralları üretir."
        },
        p22: {
          title: "Prodüksiyon İletişim ve Talep Formu (Doğrulama, Spam Koruması, Teslimat)",
          why: "Statik veya tam yığın bir iletişim formunu erişilebilir doğrulama, honeypot spam savunması, sunucusuz e-posta teslimatı ve net kullanıcı bildirimiyle bağlar."
        },
        p23: {
          title: "Acımasız Yayın Öncesi Prodüksiyon Denetimi ve Anında Hata Düzeltme Turu",
          why: "AI'yı kibar övgüleri bırakmaya, her dosyayı gerçek prodüksiyon hataları için incelemeye, en kritik hataları sıralamaya ve tek temiz turda hepsini düzeltmeye zorlar."
        },
        p24: {
          title: "Canlı Yayın, Özel Alan Adı DNS, Analitik ve Müşteri Teslimi",
          why: "Git -> Vercel/Cloudflare dağıtımı, DNS/SSL kurulumu, gizlilik odaklı analitik ve müşteri teslim dokümantasyonunu kapsayan sağlam bir canlıya geçiş rehberi oluşturur."
        },
        p25: {
          title: "Next.js App Router + Tailwind CSS v4 Prodüksiyon Mimarisi",
          why: "Resmi Next.js 15/16 ve Tailwind v4 mimarisini izler: varsayılan RSC, minimal istemci yaprakları, next/font, next/image, Metadata API ve dinamik next/og kartları."
        },
        p26: {
          title: "Ücretsiz GSAP Paketi (ScrollTrigger + SplitText + Flip) ve Lenis Koreografisi",
          why: "gsap.context(), matchMedia() ve azaltılmış hareket güvenliğini uygularken Lenis ile eşzamanlı ajans kalitesinde ScrollTrigger, SplitText ve Flip animasyonlarını yönetir."
        },
        p27: {
          title: "Three.js / React Three Fiber 3D Hero (Draco, KTX2 ve Sıfır VRAM Sızıntısı)",
          why: "Draco + KTX2 sıkıştırma, sınırlı piksel oranı, isteğe bağlı işleme, tam GPU temizliği ve anında WebP yedeğiyle akıcı, hafif bir etkileşimli 3D Hero sunar."
        },
        p28: {
          title: "Supabase Postgres RLS + İdempotent Stripe Webhook'ları ve Resend Hattı",
          why: "Tam yığın SaaS kimlik doğrulamasını, Postgres Satır Düzeyi Güvenliğini, doğrulanmış idempotent Stripe fatura webhook'larını ve kimlik doğrulamalı işlem e-postalarını sağlamlaştırır."
        },
        p29: {
          title: "Big-Tech ve Kıdemli Topluluk Zanaat Cilası (C.R.A.P., 8px Izgara ve Uç Durumlar)",
          why: "Apple HIG, Stripe, Linear ve önde gelen önyüz topluluklarının kıdemli standartlarını uygular: sıkı 4/8px boşluklar, C.R.A.P., çok katmanlı gölgeler ve uç durum testleri."
        },
        p30: {
          title: "Playwright E2E, Görsel Regresyon ve GitHub Actions CI/CD Hattı",
          why: "Prodüksiyon dağıtımlarından önce otomatik Playwright uçtan uca testleri, çoklu ekran görsel regresyon anlık görüntüleri ve bir GitHub Actions kalite kapısı kurar."
        }
      },

      roadmap: {
        "phase-1": {
          weeks: "1. - 2. Hafta",
          title: "Görsel Zanaat ve Grafik Tasarım Temelleri",
          summary: "Yazılım numaralarının veya görsel trendlerin peşinden koşmadan önce beş kalıcı sütunda ustalaşın: tipografi, hiyerarşi, ızgara sistemleri, renk ve negatif boşluk. Bunlar afişlere, marka kimliklerine, mobil uygulamalara ve web sitelerine aynı şekilde yön verir."
        },
        "phase-2": {
          weeks: "3. - 4. Hafta",
          title: "UI Zanaatı, Auto Layout, Bileşenler ve Tasarım Sistemleri",
          summary: "Statik resimlerden sistematik arayüz mühendisliğine geçin. 8px uzamsal ızgara, tasarım tokenları, etkileşimli bileşen durumları ve WCAG kontrast doğrulamasında ustalaşın."
        },
        "phase-3": {
          weeks: "5. - 6. Hafta",
          title: "UX Psikolojisi, Bilgi Mimarisi ve Kullanılabilirlik Testi",
          summary: "Görsel dekoratörleri yüksek değerli ürün tasarımcılarından ayıran şey budur. İnsan karar psikolojisini, sürtünmesiz akışları, sezgisel denetimleri ve gerçek kullanılabilirlik testlerini öğrenin."
        },
        "phase-4": {
          weeks: "7. - 8. Hafta",
          title: "Web Mimarisi, HTML/CSS Akıcılığı, Hareket ve Performans",
          summary: "Yalnızca tasarım alanında uzmanlaşsanız bile semantik HTML, CSS Box Model, Grid/Flexbox, akışkan clamp() tipografi ve Core Web Vitals hakimiyeti zanaatınızı ve piyasa değerinizi katlar."
        },
        "phase-5": {
          weeks: "9. - 10. Hafta",
          title: "Eksiksiz SEO Ustalığı: Teknik, Sayfa İçi ve Sayfa Dışı",
          summary: "Arama motorlarının sayfaları nasıl taradığını, işlediğini, dizine eklediğini ve sıraladığını kavrayın. Organik görünürlüğü olmayan muhteşem bir site çöldeki bir reklam panosudur."
        },
        "phase-6": {
          weeks: "11. - 12. Hafta",
          title: "AIO, GEO, CEO / SXO ve Kıdemli Müşteri Süreci",
          summary: "Tüm becerileri bugünün en yüksek kaldıraçlı yetkinliğinde birleştirin: Google'da sıralanan, ChatGPT/Perplexity/Gemini'de alıntılar kazanan ve ziyaretçileri gelire dönüştüren web siteleri ve içerik motorları kurun."
        },
        "phase-7": {
          weeks: "13. - 14. Hafta",
          title: "Modern AI Web Tasarımcısı (Kodsuz): Özetten Canlı Müşteri Yayınına",
          summary: "Elle kod yazmadan AI ajanlarıyla tek başınıza ajans kalitesinde eksiksiz siteler teslim etmek için gereken her şey: DESIGN.md şartnameleri, MCP iş akışları, Git geri dönüşleri, Vercel/Cloudflare yayını, DNS, formlar, GDPR analitiği ve müşteri teslimi."
        }
      }
    }
  });
})();
