// Configuração centralizada — edite facilmente seus links e projetos aqui
const PORTFOLIO_CONFIG = {
  githubUrl: "https://github.com/thierryheld",
  linkedinUrl: "https://www.linkedin.com/in/thierryoliveiraheld/"
};

const PROJECTS = [
  {
    id: "rh-power-bi",
    period: { pt: "abr. de 2026", en: "Apr 2026" },
    category: "People Analytics • Power BI",
    title: {
      pt: "Dashboard de RH — Projeto de Estudo em Power BI",
      en: "HR Analytics Dashboard — Power BI Study Project"
    },
    summary: {
      pt: "Dashboard desenvolvido com foco em análise de indicadores de Recursos Humanos para praticar modelagem de dados, visualização e geração de insights orientados à decisão.",
      en: "Dashboard built to analyze Human Resources KPIs, practicing dimensional data modeling, visualization, and decision-oriented storytelling."
    },
    chartHeights: [42, 68, 54, 88, 61, 76],
    chartLabel: { pt: "Indicadores de RH • Star Schema", en: "HR KPIs • Star Schema" },
    analyses: {
      pt: [
        "Visão geral de salários por colaborador, identificando distribuição e discrepâncias",
        "Análise de salários por departamento, destacando áreas com maior custo",
        "Distribuição de salários e demissões por filial para identificar desvios regionais",
        "Comparativo salarial entre filiais e distribuição de colaboradores por gênero",
        "Filtros interativos e dinâmicos por colaborador, filial, departamento e idade"
      ],
      en: [
        "Employee salary overview highlighting distribution and outliers",
        "Department-level salary breakdown identifying highest-cost areas",
        "Branch-level distribution of salaries and turnover to spot regional patterns",
        "Salary comparison across branches and workforce gender distribution",
        "Dynamic interactive slicers by employee, branch, department, and age"
      ]
    },
    learnings: {
      pt: [
        "Construção de layout limpo e orientado à tomada de decisão (menos é mais)",
        "Importância de contar uma história com dados, não apenas exibir gráficos",
        "Apoio estratégico a RH: controle de custos, retenção e comportamento organizacional"
      ],
      en: [
        "Designing clean, decision-oriented layouts ('less is more')",
        "Storytelling with data rather than simply displaying isolated charts",
        "Supporting strategic HR decisions on cost control, retention, and org behavior"
      ]
    },
    tags: ["Power BI", "DAX", "Power Query", "Star Schema", "Métricas de RH"],
    repoUrl: "https://github.com/thierryheld"
  },
  {
    id: "trafego-pago-power-bi",
    period: { pt: "Projeto de BI", en: "BI Project" },
    category: "Marketing Analytics • Power BI",
    title: {
      pt: "Dashboard de Performance — Tráfego Pago | Power BI",
      en: "Paid Media Performance Dashboard | Power BI"
    },
    summary: {
      pt: "Dashboard desenvolvido para monitoramento de campanhas de mídia paga, estruturando tratamento de dados e visualização de indicadores de performance.",
      en: "Dashboard built for monitoring paid media campaigns, combining data cleaning and structured performance KPI visualization."
    },
    chartHeights: [35, 52, 74, 65, 92, 81],
    chartLabel: { pt: "Campanhas & Mídia Paga", en: "Paid Media Campaigns" },
    analyses: {
      pt: [
        "Consolidação e tratamento de bases de campanhas de mídia paga",
        "Acompanhamento de métricas de performance para avaliação de resultados",
        "Visão gerencial para comparação rápida entre campanhas e períodos"
      ],
      en: [
        "Consolidation and cleaning of paid media campaign datasets",
        "Monitoring performance metrics to evaluate campaign efficiency",
        "Executive view for quick comparison across campaigns and periods"
      ]
    },
    learnings: {
      pt: [
        "Padronização e tratamento prévio dos dados antes da camada visual",
        "Conexão entre visão estratégica de Marketing e indicadores analíticos de BI"
      ],
      en: [
        "Standardizing and cleaning raw data before building visual layers",
        "Bridging strategic Marketing background with structured BI metrics"
      ]
    },
    tags: ["Microsoft Power BI", "Tratamento de Dados", "Mídia Paga", "KPIs"],
    repoUrl: "https://github.com/thierryheld"
  }
];

const I18N = {
  pt: {
    "nav.about": "Sobre",
    "nav.skills": "Competências",
    "nav.projects": "Projetos",
    "nav.experience": "Experiência",
    "nav.education": "Formação",
    "nav.contact": "Contato",
    "hero.badge": "Aberto a oportunidades de estágio em Dados, BI & Engenharia de Dados",
    "hero.greeting": "Olá, eu sou",
    "hero.headline": "Análise de Dados • Business Intelligence (BI) • SQL • Python • Power BI • Excel",
    "hero.summary": "Graduando em Ciência da Computação (USJT) e formado em Marketing pela USP, unindo mais de 8 anos de vivência corporativa no Bradesco à modelagem de dados, ETL, dashboards gerenciais e análise exploratória.",
    "hero.ctaProjects": "Ver Projetos",
    "hero.cardStatus": "Em transição para Dados",
    "hero.kpi1Label": "Vivência Corporativa",
    "hero.kpi1Sub": "2015 – 2025 • Contratos & Estratégia",
    "hero.kpi2Label": "Graduação 1",
    "hero.kpi2Sub": "Bacharelado em Marketing",
    "hero.kpi3Label": "Graduação 2",
    "hero.kpi3Sub": "Ciência da Computação (2025–2028)",
    "hero.kpi4Label": "Foco Técnico",
    "about.eyebrow": "01 / Perfil",
    "about.title": "Sobre mim",
    "about.subtitle": "Visão de negócio construída no mercado financeiro aliada à base técnica em Ciência da Computação e Dados.",
    "about.p1": "Sou graduando em Ciência da Computação pela Universidade São Judas Tadeu e formado em Marketing pela Universidade de São Paulo (USP). Estou em transição de carreira para a área de Dados, buscando minha primeira oportunidade de estágio em Análise de Dados, Business Intelligence (BI) ou Engenharia de Dados.",
    "about.p2": "Durante minha trajetória no Bradesco, atuei com gestão de ciclo de vida de contratos, acompanhamento de parcerias estratégicas (Naming Rights) e processos operacionais, desenvolvendo forte visão analítica, organização de informações e foco em tomada de decisão.",
    "about.p3": "Hoje concentro meus estudos e projetos práticos em modelagem dimensional, tratamento e visualização de dados, além de aprofundar conhecimentos em Inteligência Artificial e ambientes Cloud.",
    "about.pillar1Title": "Negócios + Computação",
    "about.pillar1Desc": "Base quantitativa e estratégica pela USP combinada à formação técnica em algoritmos, arquitetura e soluções escaláveis na USJT.",
    "about.pillar2Title": "Storytelling com Dados",
    "about.pillar2Desc": "Construção de dashboards orientados à decisão ('menos é mais'), com métricas claras, modelagem Star Schema e DAX.",
    "about.pillar3Title": "Qualidade & Pipeline",
    "about.pillar3Desc": "Limpeza, tratamento e validação com SQL Server, Python (pandas), Power Query e fundamentos de ETL/ELT.",
    "skills.eyebrow": "02 / Stack Técnica",
    "skills.title": "Competências & Ferramentas",
    "skills.filterAll": "Todas",
    "skills.filterBi": "BI & Visualização",
    "skills.filterData": "SQL & Python",
    "skills.filterOps": "Planilhas & Automação",
    "skills.tagDb": "Bancos de Dados",
    "skills.sqlDesc": "Consultas analíticas, tratamento, limpeza, qualidade e modelagem de bancos de dados relacionais.",
    "skills.pbiDesc": "Desenvolvimento de dashboards gerenciais, ETL com Power Query, modelagem dimensional (Star Schema), relacionamentos e criação de medidas em DAX.",
    "skills.tagReporting": "Relatórios",
    "skills.lookerDesc": "Integração com fontes de dados (Google Planilhas e relatórios de mídia), criação de campos calculados e filtros dinâmicos.",
    "skills.pythonDesc": "Manipulação, limpeza e análise exploratória de dados (EDA) utilizando a biblioteca pandas.",
    "skills.tagIndicators": "Indicadores",
    "skills.excelDesc": "Tabelas dinâmicas, funções lógicas e de busca (SE, PROCV), validação de dados, formatação condicional e cálculo de indicadores.",
    "skills.tagEng": "Arquitetura & Fluxos",
    "skills.etlTitle": "Engenharia de Dados & Automação",
    "skills.etlDesc": "Fundamentos de processos ETL/ELT, arquitetura de dados e automação de rotinas com Microsoft Power Automate.",
    "projects.eyebrow": "03 / Portfólio Prático",
    "projects.title": "Projetos em Destaque",
    "projects.subtitle": "Estudos aplicados em Business Intelligence com foco em modelagem, tratamento de dados e tomada de decisão.",
    "projects.detailsBtn": "Ver detalhes",
    "projects.codeBtn": "GitHub",
    "projects.analysesHeading": "Principais análises",
    "projects.learningsHeading": "Principais aprendizados",
    "exp.eyebrow": "04 / Trajetória Corporativa",
    "exp.title": "Experiência Profissional",
    "exp.subtitle": "Mais de 8 anos de atuação no Bradesco com foco em gestão contratual, parcerias estratégicas e processos.",
    "exp.role1Title": "Analista de Marketing",
    "exp.role1Date": "dez. de 2018 – jul. de 2025 · 6 anos 8 meses",
    "exp.role1Desc": "Gestão do ciclo de vida de contratos: controle de vigências, renovações, assinaturas, aditivos e prazos contratuais, garantindo conformidade e suporte às frentes estratégicas de marketing.",
    "exp.tagContract": "Gestão de Contratos",
    "exp.tagStrategy": "Estratégia de Marketing",
    "exp.role2Title": "Estagiário — Naming Rights",
    "exp.role2Date": "mai. de 2017 – dez. de 2018 · 1 ano 8 meses",
    "exp.role2Desc": "Acompanhamento dos projetos de Naming Rights, monitoramento de contrapartidas contratuais e pesquisa de viabilidade de parcerias estratégicas.",
    "exp.tagBanking": "Serviços Bancários",
    "exp.role3Title": "Jovem Aprendiz",
    "exp.role3Date": "jan. de 2015 – mai. de 2016 · 1 ano 5 meses",
    "exp.role3Desc": "Apoio em atividades administrativas e operacionais no ambiente corporativo bancário.",
    "exp.tagOps": "Rotinas Administrativas",
    "exp.tagBanking2": "Serviços Bancários",
    "edu.eyebrow": "05 / Base Acadêmica & Contínua",
    "edu.title": "Formação, Certificações & Idiomas",
    "edu.academicTitle": "Formação Acadêmica",
    "edu.usjtDegree": "Bacharelado em Ciência da Computação",
    "edu.usjtDesc": "Formação sólida e prática (3.600h) focada no desenvolvimento de soluções escaláveis, arquitetura de software, análise de dados e automação de processos.",
    "edu.uspDegree": "Bacharelado em Marketing",
    "edu.uspDesc": "Formação analítica e quantitativa (estatística, economia, finanças, lógica matemática e administração) aliada à visão estratégica e comportamento do consumidor.",
    "edu.certsTitle": "Licenças, Certificações & Cursos",
    "edu.cert1Desc": "Análise de dados, modelagem e integração entre SQL Server e Microsoft Power BI.",
    "edu.cert2Desc": "Análise de dados, modelagem relacional e fundamentos de ETL (Extração, Transformação e Carregamento).",
    "edu.courseLabel": "Curso",
    "edu.langTitle": "Idiomas",
    "edu.pt": "Português",
    "edu.ptLevel": "Nativo",
    "edu.en": "Inglês",
    "edu.enLevel": "Intermediário",
    "edu.es": "Espanhol",
    "edu.esLevel": "Básico",
    "contact.eyebrow": "06 / Vamos conversar",
    "contact.title": "Pronto para somar no seu time de Dados",
    "contact.desc": "Busco oportunidades de estágio em Análise de Dados, BI ou Engenharia de Dados em São Paulo (Presencial, Híbrido ou Remoto).",
    "contact.linkedinCta": "Conectar no LinkedIn",
    "contact.githubCta": "Explorar GitHub",
    "footer.rights": "Portfólio de Análise de Dados & BI",
    "footer.backTop": "Voltar ao topo ↑"
  },
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "hero.badge": "Open to Data Analytics, BI & Data Engineering internships",
    "hero.greeting": "Hi, I'm",
    "hero.headline": "Data Analytics • Business Intelligence (BI) • SQL • Python • Power BI • Excel",
    "hero.summary": "Computer Science undergraduate (USJT) and Marketing graduate from USP, combining 8+ years of corporate experience at Bradesco with data modeling, ETL, executive dashboards, and exploratory analysis.",
    "hero.ctaProjects": "View Projects",
    "hero.cardStatus": "Transitioning into Data",
    "hero.kpi1Label": "Corporate Track",
    "hero.kpi1Sub": "2015 – 2025 • Contracts & Strategy",
    "hero.kpi2Label": "Degree 1",
    "hero.kpi2Sub": "B.A. in Marketing",
    "hero.kpi3Label": "Degree 2",
    "hero.kpi3Sub": "Computer Science (2025–2028)",
    "hero.kpi4Label": "Tech Focus",
    "about.eyebrow": "01 / Profile",
    "about.title": "About me",
    "about.subtitle": "Business acumen built in the financial sector combined with a Computer Science and Data foundation.",
    "about.p1": "I am a Computer Science undergraduate at Universidade São Judas Tadeu and hold a Marketing degree from the University of São Paulo (USP). I am transitioning into Data and seeking my first internship opportunity in Data Analytics, Business Intelligence (BI), or Data Engineering.",
    "about.p2": "During my tenure at Bradesco, I worked on contract lifecycle management, strategic Naming Rights partnerships, and operational routines, building strong analytical thinking, organization, and decision-support skills.",
    "about.p3": "Today I focus my studies and hands-on projects on dimensional modeling, data cleaning and visualization, while deepening my knowledge in Artificial Intelligence and Cloud environments.",
    "about.pillar1Title": "Business + Computing",
    "about.pillar1Desc": "Quantitative and strategic foundation from USP paired with technical training in algorithms, architecture, and scalable systems at USJT.",
    "about.pillar2Title": "Data Storytelling",
    "about.pillar2Desc": "Decision-oriented dashboards ('less is more') with clear KPIs, Star Schema modeling, and DAX measures.",
    "about.pillar3Title": "Quality & Pipelines",
    "about.pillar3Desc": "Data cleaning, transformation, and validation using SQL Server, Python (pandas), Power Query, and ETL/ELT fundamentals.",
    "skills.eyebrow": "02 / Tech Stack",
    "skills.title": "Skills & Tools",
    "skills.filterAll": "All",
    "skills.filterBi": "BI & Visualization",
    "skills.filterData": "SQL & Python",
    "skills.filterOps": "Spreadsheets & Automation",
    "skills.tagDb": "Databases",
    "skills.sqlDesc": "Analytical queries, data cleaning, quality checks, and relational database modeling.",
    "skills.pbiDesc": "Executive dashboards, ETL with Power Query, dimensional modeling (Star Schema), relationships, and DAX measures.",
    "skills.tagReporting": "Reporting",
    "skills.lookerDesc": "Data source integration (Google Sheets and paid media reports), calculated fields, and dynamic filters.",
    "skills.pythonDesc": "Data manipulation, cleaning, and exploratory data analysis (EDA) with pandas.",
    "skills.tagIndicators": "KPIs",
    "skills.excelDesc": "Pivot tables, logical and lookup formulas (IF, VLOOKUP), data validation, conditional formatting, and KPI calculations.",
    "skills.tagEng": "Architecture & Flows",
    "skills.etlTitle": "Data Engineering & Automation",
    "skills.etlDesc": "ETL/ELT process fundamentals, data architecture, and workflow automation with Microsoft Power Automate.",
    "projects.eyebrow": "03 / Hands-on Work",
    "projects.title": "Featured Projects",
    "projects.subtitle": "Applied Business Intelligence case studies focused on data modeling, cleaning, and decision-making.",
    "projects.detailsBtn": "View details",
    "projects.codeBtn": "GitHub",
    "projects.analysesHeading": "Key analyses",
    "projects.learningsHeading": "Key takeaways",
    "exp.eyebrow": "04 / Corporate Experience",
    "exp.title": "Work Experience",
    "exp.subtitle": "Over 8 years at Bradesco working on contract lifecycle management, strategic partnerships, and operations.",
    "exp.role1Title": "Marketing Analyst",
    "exp.role1Date": "Dec 2018 – Jul 2025 · 6 yrs 8 mos",
    "exp.role1Desc": "End-to-end contract lifecycle management: tracking terms, renewals, signatures, amendments, and deadlines to support strategic marketing initiatives.",
    "exp.tagContract": "Contract Management",
    "exp.tagStrategy": "Marketing Strategy",
    "exp.role2Title": "Intern — Naming Rights",
    "exp.role2Date": "May 2017 – Dec 2018 · 1 yr 8 mos",
    "exp.role2Desc": "Tracked Naming Rights projects, monitored contractual deliverables, and researched feasibility of strategic partnerships.",
    "exp.tagBanking": "Banking Services",
    "exp.role3Title": "Apprentice",
    "exp.role3Date": "Jan 2015 – May 2016 · 1 yr 5 mos",
    "exp.role3Desc": "Supported administrative and operational routines in a corporate banking environment.",
    "exp.tagOps": "Operations",
    "exp.tagBanking2": "Banking Services",
    "edu.eyebrow": "05 / Academic & Continuous Learning",
    "edu.title": "Education, Certifications & Languages",
    "edu.academicTitle": "Education",
    "edu.usjtDegree": "B.S. in Computer Science",
    "edu.usjtDesc": "Hands-on 3,600-hour program focused on scalable solutions, software architecture, data analytics, and process automation.",
    "edu.uspDegree": "B.A. in Marketing",
    "edu.uspDesc": "Quantitative and analytical curriculum (statistics, economics, finance, mathematical logic, management) paired with strategic consumer insights.",
    "edu.certsTitle": "Licenses, Certifications & Courses",
    "edu.cert1Desc": "Data analysis, modeling, and integration between SQL Server and Microsoft Power BI.",
    "edu.cert2Desc": "Data analysis, relational modeling, and ETL (Extract, Transform, Load) fundamentals.",
    "edu.courseLabel": "Course",
    "edu.langTitle": "Languages",
    "edu.pt": "Portuguese",
    "edu.ptLevel": "Native",
    "edu.en": "English",
    "edu.enLevel": "Intermediate",
    "edu.es": "Spanish",
    "edu.esLevel": "Basic",
    "contact.eyebrow": "06 / Let's connect",
    "contact.title": "Ready to contribute to your Data team",
    "contact.desc": "Seeking internship opportunities in Data Analytics, BI, or Data Engineering in São Paulo (On-site, Hybrid, or Remote).",
    "contact.linkedinCta": "Connect on LinkedIn",
    "contact.githubCta": "Explore GitHub",
    "footer.rights": "Data Analytics & BI Portfolio",
    "footer.backTop": "Back to top ↑"
  }
};

let currentLang = localStorage.getItem("portfolio-lang") || "pt";

function applyConfigLinks() {
  const heroGh = document.getElementById("hero-github-link");
  const contactGh = document.getElementById("contact-github-link");
  if (heroGh) heroGh.href = PORTFOLIO_CONFIG.githubUrl;
  if (contactGh) contactGh.href = PORTFOLIO_CONFIG.githubUrl;
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project) => {
    const bars = project.chartHeights
      .map((h) => `<div class="chart-bar" style="height:${h}%"></div>`)
      .join("");
    const highlights = project.analyses[currentLang]
      .slice(0, 3)
      .map((item) => `<li>${item}</li>`)
      .join("");
    const tags = project.tags.map((t) => `<span class="tag">${t}</span>`).join("");

    return `
      <article class="card project-card">
        <div class="project-visual" aria-hidden="true">
          <div class="project-visual__header">
            <span>${project.chartLabel[currentLang]}</span>
            <span>${project.period[currentLang]}</span>
          </div>
          <div class="chart-bars">${bars}</div>
        </div>

        <div class="project-card__meta">
          <span class="mono-tag">${project.category}</span>
        </div>

        <h3>${project.title[currentLang]}</h3>
        <p>${project.summary[currentLang]}</p>

        <ul class="project-card__highlights">${highlights}</ul>
        <div class="tag-row">${tags}</div>

        <div class="project-card__actions">
          <button type="button" class="btn btn--primary btn--sm" data-open-project="${project.id}">
            ${I18N[currentLang]["projects.detailsBtn"]}
          </button>
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
            ${I18N[currentLang]["projects.codeBtn"]}
          </a>
        </div>
      </article>
    `;
  }).join("");
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  const modal = document.getElementById("project-modal");
  if (!project || !modal) return;

  document.getElementById("modal-period").textContent = `${project.category} • ${project.period[currentLang]}`;
  document.getElementById("modal-title").textContent = project.title[currentLang];
  document.getElementById("modal-summary").textContent = project.summary[currentLang];
  document.getElementById("modal-analyses-heading").textContent = I18N[currentLang]["projects.analysesHeading"];
  document.getElementById("modal-learnings-heading").textContent = I18N[currentLang]["projects.learningsHeading"];

  document.getElementById("modal-analyses").innerHTML = project.analyses[currentLang]
    .map((item) => `<li>${item}</li>`)
    .join("");
  document.getElementById("modal-learnings").innerHTML = project.learnings[currentLang]
    .map((item) => `<li>${item}</li>`)
    .join("");
  document.getElementById("modal-tags").innerHTML = project.tags
    .map((tag) => `<span class="tag">${tag}</span>`)
    .join("");
  document.getElementById("modal-links").innerHTML = `
    <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
      ${I18N[currentLang]["projects.codeBtn"]}
    </a>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

  const langLabel = document.getElementById("lang-label");
  if (langLabel) langLabel.textContent = lang === "pt" ? "EN" : "PT";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  renderProjects();
}

function setupSkillFilters() {
  const tabs = document.querySelectorAll("[data-skill-filter]");
  const cards = document.querySelectorAll(".skill-card");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-skill-filter");
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      cards.forEach((card) => {
        const categories = card.getAttribute("data-category").split(" ");
        const show = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

function setupThemeToggle() {
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const toggle = document.getElementById("theme-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

function setupMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyConfigLinks();
  setupThemeToggle();
  setupSkillFilters();
  setupMobileMenu();
  applyLanguage(currentLang);

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "pt" ? "en" : "pt");
  });

  document.getElementById("projects-grid")?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-open-project]");
    if (btn) openProjectModal(btn.getAttribute("data-open-project"));
  });

  document.getElementById("modal-close")?.addEventListener("click", closeProjectModal);
  document.getElementById("project-modal")?.addEventListener("click", (event) => {
    if (event.target.id === "project-modal") closeProjectModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectModal();
  });
});
