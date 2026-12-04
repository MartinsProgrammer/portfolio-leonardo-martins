import type { Metadata } from "next";
import { asset, profile } from "@/lib/data";

export type Locale = "pt" | "en";
export const htmlLanguage = { pt: "pt-PT", en: "en" } as const;
export const homePath = { pt: "/", en: "/en/" } as const;
export const site = "https://martinsprogrammer.github.io";
export { asset, profile };

export const experience = [
  { title: "Proteção Civil de Santo Tirso", year: "2025", pt: "Estágio de programação · desenvolvimento de uma aplicação.", en: "Software development internship · application development." },
  { title: "A. Sampaio & Filhos", year: "2024", pt: "Estágio de programação · Flutter, APIs em C# e bases de dados Oracle.", en: "Software development internship · Flutter, C# APIs and Oracle databases." },
  { title: "DP Informática", year: "2023", pt: "Estágio de suporte técnico · manutenção, Shopify e atendimento.", en: "IT support internship · maintenance, Shopify and customer support." },
  { title: "VB Informática", year: "2022", pt: "Estágio técnico · montagem, manutenção e diagnóstico de computadores.", en: "IT internship · computer assembly, maintenance and troubleshooting." },
];

export const skills = [
  { pt: "Web", en: "Web", items: ["TypeScript", "React", "Next.js", "HTML", "CSS"] },
  { pt: "Mobile", en: "Mobile", items: ["Flutter", "Dart", "Kotlin", "Jetpack Compose"] },
  { pt: "Backend e dados", en: "Backend & data", items: ["C#", "ASP.NET", "Supabase", "PostgreSQL", "SQL"] },
];

type CaseText = { category: string; summary: string; problem: string; work: string[]; alt?: string };
type Project = { kind?: "internship"; slug: string; title: string; image?: { src: string; width: number; height: number }; stack: string[]; pt: CaseText; en: CaseText };
export const projects: Project[] = [
  {
    slug: "nexo", title: "NEXO", image: { src: "/images/nexo-mockup.webp", width: 1200, height: 1000 },
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
    pt: { category: "Gestão escolar", summary: "Gestão de escolas de condução, das aulas aos pagamentos.", problem: "Uma escola de condução precisa de coordenar alunos, instrutores, veículos e horários, mantendo a informação de cada escola separada.", work: ["Fluxos de gestão de alunos, instrutores e veículos.", "Planeamento de aulas e exames e registo de pagamentos.", "Acesso organizado por escola e perfil."], alt: "Captura real dos painéis do NEXO" },
    en: { category: "School management", summary: "Driving school management, from lessons to payments.", problem: "Driving schools must coordinate students, instructors, vehicles and timetables while keeping each school's data separate.", work: ["Student, instructor and vehicle management.", "Lesson and exam scheduling and payment records.", "Access organised by school and role."], alt: "Screenshot of the NEXO dashboards" },
  },
  {
    slug: "marcly", title: "Marcly", stack: [],
    pt: { category: "Software para clínicas", summary: "Um projeto de software para apoiar a gestão de uma clínica.", problem: "Organizar a agenda e tornar as tarefas quotidianas mais claras numa interface de gestão.", work: ["Trabalho na agenda e nas configurações.", "Revisão do comportamento em ecrãs pequenos.", "Substituição de confirmações nativas por diálogos com gestão de foco."] },
    en: { category: "Clinic software", summary: "A software project designed to support clinic administration.", problem: "Organise scheduling and make routine tasks clearer in a management interface.", work: ["Work on scheduling and settings.", "Improvements for small screens.", "Replacement of native confirmations with dialogs that manage focus."] },
  },
  {
    slug: "nora", title: "NORA", image: { src: "/images/nora-mockup.webp", width: 1200, height: 1000 },
    stack: ["Kotlin", "Jetpack Compose"],
    pt: { category: "Aplicação Android", summary: "Uma aplicação de segurança pessoal com um fluxo discreto de SOS.", problem: "Reduzir o número de passos para preparar um pedido de ajuda a contactos de confiança.", work: ["Fluxo SOS com SMS e localização.", "Exploração de um gesto com os botões de volume.", "A entrega de eventos depende do estado do Android; não é garantida com o ecrã desligado."], alt: "Capturas reais da aplicação Android NORA" },
    en: { category: "Android app", summary: "A personal safety app with a discreet SOS flow.", problem: "Reduce the number of steps needed to ask trusted contacts for help.", work: ["SOS flow using SMS and location.", "Exploration of a gesture using the volume buttons.", "Input delivery depends on the state of Android; it is not guaranteed with the display off."], alt: "Screenshots of the NORA Android app" },
  },
  {
    slug: "civilconnect", title: "CivilConnect", kind: "internship",
    image: { src: "/images/civilconnect-mockup.webp", width: 1200, height: 1000 },
    stack: ["Flutter", "Dart", "APIs REST"],
    pt: {
      category: "Proteção Civil de Santo Tirso",
      summary: "Aplicação móvel que reúne informação e serviços de proteção civil para a população de Santo Tirso.",
      problem: "Reunir informação útil, como avisos, risco de incêndio e contactos de emergência, e dar à população um canal para reportar ocorrências.",
      work: ["Desenvolvida durante o estágio no Serviço Municipal de Proteção Civil.", "Informação sobre incêndios, risco, queimas, meteorologia e avisos.", "Reporte de ninhos de vespa velutina e gestão de conteúdos e reportes no backoffice."],
      alt: "Capturas reais da aplicação CivilConnect, com o ecrã inicial e o menu principal",
    },
    en: {
      category: "Santo Tirso Civil Protection",
      summary: "A mobile app bringing civil protection information and services together for residents of Santo Tirso.",
      problem: "Put alerts, wildfire risk and emergency contacts in one place and give residents a channel for reporting incidents.",
      work: ["Developed during an internship with the municipal civil protection service.", "Information on wildfires, fire risk, legal burns, weather and alerts.", "Reports of Asian hornet nests, with a back office for managing content and reports."],
      alt: "CivilConnect app screenshots showing the start screen and main menu",
    },
  },
];
export const projectPath = (locale: Locale, slug: string) => locale === "pt" ? `/projetos/${slug}/` : `/en/projects/${slug}/`;
export const logicalPaths = [homePath.pt, homePath.en, ...projects.flatMap(({slug}) => [projectPath("pt", slug), projectPath("en", slug)])];
export const projectParams = () => projects.map(({ slug }) => ({ slug }));
export const getProject = (slug: string) => projects.find(project => project.slug === slug);
export const absolute = (path: string) => `${site}${asset(path)}`;

export function pageMetadata(locale: Locale, project?: Project): Metadata {
  const title = project ? `${project.title} | Leonardo Martins` : locale === "pt"
    ? "Leonardo Martins | Programador Web e Mobile" : "Leonardo Martins | Web and Mobile Developer";
  const description = project ? project[locale].summary : locale === "pt"
    ? "Portfólio de Leonardo Martins: desenvolvimento de websites, aplicações móveis e sistemas de gestão."
    : "Leonardo Martins's portfolio: web development, mobile applications and management software.";
  const paths = project ? { pt: projectPath("pt", project.slug), en: projectPath("en", project.slug) } : homePath;
  const canonical = absolute(paths[locale]);
  const image = absolute(project?.image?.src ?? "/images/og-image.jpg");
  return {
    title, description,
    alternates: { canonical, languages: { "pt-PT": absolute(paths.pt), en: absolute(paths.en), "x-default": absolute(paths.pt) } },
    openGraph: { title, description, url: canonical, type: "website", locale: locale === "pt" ? "pt_PT" : "en_GB", images: [{ url: image }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    icons: { icon: asset("/icon.svg") },
  };
}

export const copy = {
  pt: {
    skip: "Saltar para o conteúdo", nav: "Navegação principal", switcher: "Idioma",
    projects: "Projetos", services: "Serviços", about: "Sobre", contact: "Contacto",
    role: "Desenvolvimento web e mobile", location: "Santo Tirso, Portugal",
    heading: ["Software para resolver", "problemas reais."],
    intro: "Desenvolvo websites, aplicações móveis e sistemas de gestão. Conhece o meu trabalho ou fala comigo sobre o teu projeto.",
    seeProjects: "Ver projetos", speak: "Falar comigo", selected: "Trabalhos selecionados", case: "Ler estudo de caso", personal: "Projeto próprio", internship: "Projeto de estágio",
    servicesTitle: "O que posso desenvolver", servicesList: [
      ["Websites institucionais", "Sites responsivos com uma estrutura clara, pensados para apresentar a atividade e facilitar o contacto."],
      ["Aplicações móveis", "Interfaces e fluxos para Android e protótipos que permitem testar uma ideia antes de a ampliar."],
      ["Sistemas de gestão", "Ferramentas à medida para organizar dados, acompanhar operações e reduzir tarefas manuais."],
    ],
    aboutTitle: "Sobre mim", aboutText: "Sou o Leonardo Martins, programador web e mobile de Santo Tirso. Gosto de transformar processos do dia a dia em software claro e fácil de usar.",
    education: "Formação", course: "Técnico de Gestão e Programação de Sistemas Informáticos", school: "Escola Profissional de Serviços Cidenai · 2022–2025",
    experience: "Experiência", skills: "Competências", cv: "Descarregar CV",
    contactTitle: "Vamos falar sobre o teu projeto?", contactText: "Conta-me o que queres construir ou melhorar. Para recrutamento, podes também contactar-me pelo LinkedIn.",
    problem: "O problema", contribution: "O que trabalhei", stack: "Tecnologias", back: "Todos os projetos",
  },
  en: {
    skip: "Skip to content", nav: "Main navigation", switcher: "Language",
    projects: "Projects", services: "Services", about: "About", contact: "Contact",
    role: "Web and mobile development", location: "Santo Tirso, Portugal",
    heading: ["Software for", "real-world problems."],
    intro: "I build websites, mobile apps and management software. Explore my work or get in touch about your project.",
    seeProjects: "View projects", speak: "Get in touch", selected: "Selected work", case: "Read case study", personal: "Independent project", internship: "Internship project",
    servicesTitle: "What I can build", servicesList: [
      ["Organisational websites", "Responsive, clearly structured websites that explain what you do and make it easy to get in touch."],
      ["Mobile applications", "Android interfaces and user flows, plus prototypes that help test an idea before expanding it."],
      ["Management software", "Custom tools that organise data, track operations and reduce manual work."],
    ],
    aboutTitle: "About me", aboutText: "I'm Leonardo Martins, a web and mobile developer from Santo Tirso, Portugal. I enjoy turning everyday processes into clear, usable software.",
    education: "Education", course: "Vocational qualification in IT Systems Management and Programming", school: "Escola Profissional de Serviços Cidenai · 2022–2025",
    experience: "Experience", skills: "Skills", cv: "Download CV (Portuguese)",
    contactTitle: "Let's talk about your project", contactText: "Tell me what you would like to build or improve. For recruitment, you can also reach me on LinkedIn.",
    problem: "The problem", contribution: "What I worked on", stack: "Technologies", back: "All projects",
  },
} as const;

// Only the approved public copy goes into the static export. It is in Portuguese.
export const publicCv = "/cv/Leonardo-Martins-PT.pdf";
