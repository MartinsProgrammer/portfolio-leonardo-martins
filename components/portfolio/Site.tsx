import type { ReactNode } from "react";
import { asset, copy, experience, homePath, htmlLanguage, profile, projectPath, projects, publicCv, skills, type Locale } from "@/lib/portfolio";
import type { getProject } from "@/lib/portfolio";

export function Shell({ locale, slug, children }: { locale: Locale; slug?: string; children: ReactNode }) {
  const t = copy[locale];
  const home = asset(homePath[locale]);
  const langHref = (l: Locale) => asset(slug ? projectPath(l, slug) : homePath[l]);
  return <>
    <a className="skip" href="#conteudo">{t.skip}</a>
    <header className="site-header frame">
      <a className="brand" href={home}>
        <img className="brand-mark" src={asset("/icon.svg")} width={42} height={42} alt="" decoding="async" />
        <strong>Leonardo Martins</strong>
      </a>
      <nav className="site-nav" aria-label={t.nav}>
        <a href={`${home}#projetos`}>{t.projects}</a><a href={`${home}#servicos`}>{t.services}</a>
        <a href={`${home}#sobre`}>{t.about}</a><a href={`${home}#contacto`}>{t.contact}</a>
      </nav>
      <nav className="languages" aria-label={t.switcher}>
        {(["pt","en"] as const).map(l => <a key={l} href={langHref(l)} lang={htmlLanguage[l]} hrefLang={htmlLanguage[l]} aria-current={locale === l ? "page" : undefined} aria-label={l === "pt" ? "PT: Português" : "EN: English"}>{l.toUpperCase()}</a>)}
      </nav>
    </header>
    <main id="conteudo" tabIndex={-1}>{children}</main>
    <footer className="site-footer frame">
      <span>Leonardo Martins · {t.role}</span>
      <div><a href={profile.github}>GitHub</a><a href={profile.linkedin}>LinkedIn</a><a href={asset(publicCv)} hrefLang="pt-PT" download>{t.cv}</a></div>
    </footer>
  </>;
}

function ProjectArt({ project, locale }: { project: NonNullable<ReturnType<typeof getProject>>; locale: Locale }) {
  const img = project.image;
  if (!img) return <div className="wordmark" aria-hidden="true"><span>Marcly<span>.</span></span></div>;
  // Export to GitHub Pages serves the existing WebP without an image optimisation server.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(img.src)} width={img.width} height={img.height} alt={project[locale].alt ?? project.title} loading="lazy" decoding="async" />;
}

export function PortfolioHome({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <Shell locale={locale}>
    <section className="hero frame">
      <p className="eyebrow">{t.role} <span aria-hidden="true">/</span> {t.location}</p>
      <h1>{t.heading[0]}<br />{t.heading[1]}</h1>
      <p className="hero-intro">{t.intro}</p>
      <div className="actions">
        <a className="button primary" href="#projetos">{t.seeProjects} <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 2.5v10m-4-4 4 4 4-4" /></svg></a>
        <a className="button" href="#contacto">{t.speak}</a>
        <a className="button" href={asset(publicCv)} hrefLang="pt-PT" download>{t.cv}</a>
      </div>
    </section>
    <section className="section frame" id="projetos">
      <p className="eyebrow">01 / {t.projects}</p><h2>{t.selected}</h2>
      <div className="projects">{projects.map((p, i) => <article key={p.slug} className={`project project-${p.slug}`}>
        <div className="project-copy">
          <p className="eyebrow">0{i+1} / {p[locale].category}</p>
          <h3>{p.title}</h3><p>{p[locale].summary}</p>
          <a className="text-link" href={asset(projectPath(locale, p.slug))} aria-label={`${t.case}: ${p.title}`}>{t.case} <span aria-hidden="true">→</span></a>
        </div><div className="project-art"><ProjectArt project={p} locale={locale} /></div>
      </article>)}</div>
    </section>
    <section className="section frame" id="servicos">
      <p className="eyebrow">02 / {t.services}</p><h2>{t.servicesTitle}</h2>
      <div className="service-grid">{t.servicesList.map(([title, description], i) => <article key={title}>
        <p className="eyebrow">0{i+1}</p><h3>{title}</h3><p>{description}</p>
      </article>)}</div>
    </section>
    <section className="section frame" id="sobre">
      <p className="eyebrow">03 / {t.about}</p><h2>{t.aboutTitle}</h2>
      <div className="about-grid"><div>
        <p>{t.aboutText}</p>
        <h3>{t.education}</h3><p>{t.course}<br /><span className="muted">{t.school}</span></p>
        <h3>{t.skills}</h3><dl className="skills">{skills.map(s => <div key={s.en}><dt>{s[locale]}</dt><dd>{s.items.join(" · ")}</dd></div>)}</dl>
      </div><div id="experiencia"><h3>{t.experience}</h3><ol className="timeline">
        {experience.map(e => <li key={e.title}><span>{e.year}</span><div><strong>{e.title}</strong><p>{e[locale]}</p></div></li>)}
      </ol></div></div>
    </section>
    <section className="section contact frame" id="contacto">
      <p className="eyebrow">04 / {t.contact}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
      <div className="actions"><a className="button primary" href={`mailto:${profile.email}`}>{profile.email}</a><a className="button" href={profile.linkedin}>LinkedIn</a><a className="button" href={profile.github}>GitHub</a></div>
    </section>
  </Shell>;
}

export function CaseStudy({ locale, project }: { locale: Locale; project: NonNullable<ReturnType<typeof getProject>> }) {
  const t = copy[locale];
  const data = project[locale];
  return <Shell locale={locale} slug={project.slug}>
    <article className="frame case">
      <a className="text-link back" href={`${asset(homePath[locale])}#projetos`}>← {t.back}</a>
      <p className="eyebrow">{data.category} / {project.kind === "internship" ? t.internship : t.personal}</p>
      <h1>{project.title}</h1><p className="hero-intro">{data.summary}</p>
      <div className={`case-art project-art project-${project.slug}`}><ProjectArt project={project} locale={locale}/></div>
      <div className="case-details"><section><h2>{t.problem}</h2><p>{data.problem}</p></section>
        <section><h2>{t.contribution}</h2><ul>{data.work.map(item => <li key={item}>{item}</li>)}</ul></section>
        {project.stack.length > 0 && <section><h2>{t.stack}</h2><p>{project.stack.join(" · ")}</p></section>}
      </div>
    </article>
  </Shell>;
}
