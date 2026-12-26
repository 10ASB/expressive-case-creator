import { Link } from '@tanstack/react-router'
import { dossier, skills, skillGroups } from '@/lib/dossier'
import { identity } from '@/lib/identity'
import { featuredSlugs, isFeatured, portfolioProjects, type Project } from '@/lib/projects'

const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer">{children}<span className="rc-sr"> (opens in a new tab)</span></a>
const statusLabel = (p: Project) => `${p.status}${p.slug === 'agrifarm' ? ' — not deployed' : ''}`

function FeaturedProject({ project: p }: { project: Project }) {
  const b = p.details?.benchmark
  return <article className="rc-card">
    <header><h3>{p.name}</h3><span className={`rc-status rc-${p.status.toLowerCase().replace(' ', '-')}`}>{statusLabel(p)}</span></header>
    <p>{p.tagline}</p>
    {p.stack.length > 0 && <ul className="rc-chips" aria-label="Technologies">{p.stack.map(t => <li key={t}>{t}</li>)}</ul>}
    <details><summary>Problem, build and results</summary><dl>
      <div><dt>Problem</dt><dd>{p.problem}</dd></div>
      <div><dt>What was built</dt><dd>{p.built}</dd></div>
      {b ? <>
        <div><dt>Run 1 — supervised split</dt><dd>ResNet18 with a modified final layer, 204 / 44 / 44 train / validation / test images. Reported test accuracy 1.0 and anomaly recall 1.0 on the 44-image test set.</dd></div>
        <div><dt>Run 2 — repository benchmark</dt><dd>{b.intro} {b.metrics} {b.caveat}</dd></div>
      </> : <div><dt>Results</dt><dd>{p.outcome}</dd></div>}
    </dl></details>
    <p className="rc-links">{p.repos ? p.repos.map(r => <Out key={r.url} href={r.url}>{r.label}</Out>) : p.githubUrl && <Out href={p.githubUrl}>Code on GitHub</Out>}{p.liveUrl && <Out href={p.liveUrl}>Live demo</Out>}<Link to="/work/$slug" params={{ slug: p.slug }}>Full case study</Link></p>
  </article>
}

export function RecruiterPage() {
  const e = dossier.experience
  const featured = featuredSlugs.flatMap(slug => portfolioProjects.filter(p => p.slug === slug))
  const others = portfolioProjects.filter(p => !isFeatured(p))
  return <div className="rc">
    <a href="#rc-main" className="rc-skip">Skip to content</a>
    <header className="rc-top"><div className="rc-wrap">
      <a href="#rc-main" className="rc-name">{identity.name}</a>
      <nav aria-label="Sections"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#certificates">Certificates</a><a href="#contact">Contact</a></nav>
      <Link to="/" className="rc-pill">Protocol ASB-10 view →</Link>
    </div></header>
    <main id="rc-main" className="rc-wrap" tabIndex={-1}>
      <section className="rc-hero">
        <h1>{identity.name}</h1>
        <p className="rc-headline">{dossier.headline}</p>
        <p className="rc-lede">{dossier.intro}</p>
        <p className="rc-meta">{dossier.location} · Available for his next internship</p>
        <p className="rc-actions"><a className="rc-btn rc-primary" href={`mailto:${identity.email}`}>Email Akshay</a><Out href={identity.github}>GitHub</Out><Out href={identity.linkedin}>LinkedIn</Out><button type="button" className="rc-btn" onClick={() => window.print()}>Print / save as PDF</button></p>
      </section>

      <section id="projects" aria-labelledby="rc-projects"><h2 id="rc-projects">Projects</h2>
        <div className="rc-cards">{featured.map(p => <FeaturedProject key={p.slug} project={p}/>)}</div>
        <h3 className="rc-sub">More projects</h3>
        <ul className="rc-list">{others.map(p => <li key={p.slug}><div><Link to="/work/$slug" params={{ slug: p.slug }}>{p.name}</Link><span>{p.tagline}</span></div><span className={`rc-status rc-${p.status.toLowerCase().replace(' ', '-')}`}>{p.status}</span></li>)}</ul>
      </section>

      <section id="experience" aria-labelledby="rc-exp"><h2 id="rc-exp">Experience</h2>
        <div className="rc-row"><div><h3>{e.role}</h3><p>{e.company} · {e.location}</p></div><p className="rc-when">{e.dates}<br/>{e.period} · {e.code}</p></div>
        <p>{e.description}</p>
        <ol className="rc-weeks">{e.weeks.map(w => <li key={w.week}><strong>{w.week}</strong><div><p>{w.theme}</p><p className="rc-links">{w.repos.map(r => <Out key={r.url} href={r.url}>{r.label}</Out>)}</p></div></li>)}</ol>
        <h3 className="rc-sub">Education</h3>
        {dossier.education.map(ed => <div className="rc-row" key={ed.year}><div><h4>{ed.degree}</h4><p>{ed.name}</p></div><p className="rc-when">{ed.year}</p></div>)}
      </section>

      <section id="skills" aria-labelledby="rc-skills"><h2 id="rc-skills">Skills</h2>
        <p className="rc-note">Each skill carries an honest level: used in a project, practiced in a lab or internship exercise, or still learning.</p>
        <dl className="rc-skills">{skillGroups.map(g => <div key={g}><dt>{g}</dt><dd>{skills.filter(s => s.group === g).map(s => <span key={s.name}>{s.name} <small>{s.level}</small></span>)}</dd></div>)}</dl>
      </section>

      <section id="certificates" aria-labelledby="rc-certs"><h2 id="rc-certs">Certificates</h2>
        <ul className="rc-list">{dossier.achievements.map(a => <li key={a.title}><div><strong>{a.title}</strong><span>{a.issuer} · {a.issued}</span></div>{'verifyUrl' in a && a.verifyUrl ? <Out href={a.verifyUrl}>Verify</Out> : null}</li>)}</ul>
      </section>

      <section id="contact" aria-labelledby="rc-contact"><h2 id="rc-contact">Contact</h2>
        <p>{dossier.availability}</p>
        <p className="rc-actions"><a className="rc-btn rc-primary" href={`mailto:${identity.email}`}>{identity.email}</a><Out href={identity.linkedin}>LinkedIn</Out><Out href={identity.github}>GitHub</Out><Link to="/assistant">Ask the J.A.R.V.I.S. assistant</Link></p>
      </section>
    </main>
    <footer className="rc-foot rc-wrap"><span>{identity.name} · Mysuru, India</span><Link to="/">Protocol ASB-10 view →</Link></footer>
  </div>
}
