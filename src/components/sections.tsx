import { useEffect } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Download, Github, ImageOff, Linkedin, Mail, Instagram } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChapterMark } from '@/components/chapter-mark'
import { T } from '@/lib/mode'
import { dossier, skills, skillGroups, skillLevels, hobbyGroups, resume } from '@/lib/dossier'
import { identity } from '@/lib/identity'
import { NOT_PROVIDED, NO_LINK, featuredSlugs, portfolioProjects, screenshotSlots, visualLabel, type Project } from '@/lib/projects'

export const statusClass = (status: string) => `status-badge status-${status.toLowerCase().replace(' ', '-')}`
const Ext = ({ href, children, label }: { href: string; children: React.ReactNode; label?: string }) => <a className="cs-link" href={href} target="_blank" rel="noopener noreferrer">{children} <ArrowUpRight size={13} aria-hidden="true"/><span className="sr-only">{label ? ` ${label}` : ''} (opens in a new tab)</span></a>

/** Repository and live-demo links; a plain label stands in where no real URL exists. */
export function ProjectLinks({ project, labelled = false }: { project: Project; labelled?: boolean }) {
  return <div className="project-links">
    {project.liveUrl
      ? <Button asChild><a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight aria-hidden="true"/><span className="sr-only"> for {project.name} (opens in a new tab)</span></a></Button>
      : !labelled && <span className="link-missing">Live demo: {NO_LINK}</span>}
    {project.githubUrl
      ? <Button asChild variant="outline"><a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true"/> Repository <ArrowUpRight aria-hidden="true"/><span className="sr-only"> for {project.name} (opens in a new tab)</span></a></Button>
      : !labelled && <span className="link-missing">Repository: {NO_LINK}</span>}
  </div>
}

function PlaceholderSlot({ title, note }: { title: string; note: string }) {
  return <li className="artifact-slot" role="img" aria-label={`${title}: ${note}. Placeholder, not a real image.`}>
    <ImageOff aria-hidden="true" size={22}/>
    <strong>{title}</strong>
    <span>{note}</span>
  </li>
}

/** The labelled case-study body shared by every project page. */
export function CaseDetails({ project }: { project: Project }) {
  const d = project.details
  const slots = screenshotSlots(project)
  const total = d?.split?.reduce((n, s) => n + s.count, 0) ?? 0
  const text = (value?: string) => value ? <p>{value}</p> : <p className="not-provided">{NOT_PROVIDED}</p>
  const repos = project.repos ?? (project.githubUrl ? [{ label: project.githubUrl.replace('https://', ''), url: project.githubUrl }] : [])
  return <div className="case-details">
    <p className="case-status"><span className={statusClass(project.status)}><i aria-hidden="true"/>Status: {project.status}</span>{d?.statusNote && <span className="case-status-note">{d.statusNote}</span>}</p>

    <section className="cs-grid" aria-label="Case study summary">
      <div className="cs-field"><h2>Problem</h2>{text(project.problem)}</div>
      <div className="cs-field"><h2>What I built</h2>{text(project.built)}{project.solution && project.solution !== project.built && !d?.workflow && <p>{project.solution}</p>}</div>
      <div className="cs-field"><h2>My contribution</h2>{text(project.contribution)}</div>
      <div className="cs-field"><h2>Tools &amp; technologies</h2>{project.stack.length ? <ul className="stack-chips">{project.stack.map(t => <li key={t}>{t}</li>)}</ul> : <p className="not-provided">Not provided</p>}</div>
      <div className="cs-field cs-wide"><h2>Architecture</h2>{project.architecture ? <ol className="cs-arch">{project.architecture.map(a => <li key={a}>{a}</li>)}</ol> : <p className="not-provided">{NOT_PROVIDED}</p>}</div>
      <div className="cs-field"><h2>Results</h2>{text(project.outcome)}</div>
      <div className="cs-field"><h2>Challenges &amp; solutions</h2>{text(project.challenges)}</div>
      <div className="cs-field"><h2>Code</h2>{repos.length ? <ul className="cs-repos">{repos.map(r => <li key={r.url}><Ext href={r.url} label={`repository for ${project.name}`}>{r.label}</Ext></li>)}</ul> : <p className="not-provided">{NO_LINK}</p>}</div>
      <div className="cs-field"><h2>Live demo &amp; video</h2>{project.liveUrl ? <p><Ext href={project.liveUrl} label={`live demo of ${project.name}`}>{project.liveUrl.replace('https://', '')}</Ext></p> : <p className="not-provided">Live demo: {NO_LINK}</p>}<p className="not-provided">Demo video: {NO_LINK}</p></div>
      {project.research && <div className="cs-field cs-wide"><h2>Background &amp; data</h2><p>{project.research}</p></div>}
    </section>

    {d?.workflow && <section className="cs-block" aria-labelledby="cs-workflow"><h2 id="cs-workflow">Model &amp; training workflow (classification run)</h2><ol className="cs-workflow">{d.workflow.map((w, i) => <li key={w.step}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><strong>{w.step}</strong><p>{w.text}</p></li>)}</ol></section>}

    {d?.split && <section className="cs-block" aria-labelledby="cs-split"><h2 id="cs-split">Dataset split</h2><div className="cs-split" role="img" aria-label={`Dataset split: ${d.split.map(s => `${s.count} ${s.label.toLowerCase()} images`).join(', ')}`}>{d.split.map(s => <div key={s.label} style={{ flexGrow: s.count }}><strong>{s.count}</strong><span>{s.label}</span></div>)}</div><p className="cs-footnote">Image counts per split, drawn to scale ({total} images in total).</p></section>}

    {d?.metrics && <section className="cs-block" aria-labelledby="cs-metrics"><h2 id="cs-metrics">Reported results</h2><dl className="cs-metrics">{d.metrics.map(m => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd><small>{m.scope}</small></div>)}</dl>{d.caveat && <p className="cs-caveat" role="note"><strong>Read with care.</strong> {d.caveat}</p>}</section>}

    {d?.benchmark && <section className="cs-block" aria-labelledby="cs-bench"><h2 id="cs-bench">{d.benchmark.title}</h2><p className="cs-footnote">{d.benchmark.intro}</p><div className="cs-table-wrap"><table className="cs-table"><caption className="sr-only">Test images flagged as defective, by group</caption><thead><tr><th scope="col">Group</th><th scope="col">Test images</th><th scope="col">Flagged</th></tr></thead><tbody>{d.benchmark.rows.map(r => <tr key={r.group}><th scope="row">{r.group}</th><td>{r.total}</td><td>{r.flagged}</td></tr>)}</tbody></table></div><p>{d.benchmark.metrics}</p><p className="cs-caveat" role="note"><strong>Read with care.</strong> {d.benchmark.caveat}</p></section>}

    {d?.days && <section className="cs-block" aria-labelledby="cs-days"><h2 id="cs-days">Daily repositories</h2><div className="cs-days">{d.days.map(w => <div key={w.week}><h3>{w.week}</h3><ol>{w.items.map(i => <li key={i.day}><span aria-hidden="true">{i.day}</span><Ext href={i.url} label={`Day ${i.day} repository`}>{i.topic}</Ext></li>)}</ol></div>)}</div></section>}

    {d?.roles && <section className="cs-block" aria-labelledby="cs-roles"><h2 id="cs-roles">Roles &amp; access (in scope)</h2><dl className="cs-roles">{d.roles.map(r => <div key={r.name}><dt>{r.name}</dt><dd>{r.access}</dd></div>)}</dl></section>}

    {d?.modules && <section className="cs-block" aria-labelledby="cs-modules"><h2 id="cs-modules">Modules in scope</h2>{d.modulesNote && <p className="cs-footnote">{d.modulesNote}</p>}<ul className="cs-modules">{d.modules.map(m => <li key={m}><span>{m}</span><em>Planned</em></li>)}</ul></section>}

    {slots.length > 0 && <section className="cs-block" aria-labelledby="cs-artifacts"><h2 id="cs-artifacts">{d?.slots ? 'Screens & artifacts' : 'Add project screenshots'}</h2><p className="cs-footnote">These slots stay empty until genuine files are supplied. Nothing here is generated or mocked up.</p><ul className="artifact-slots">{slots.map(s => <PlaceholderSlot key={s.title} {...s}/>)}</ul></section>}

    <figure className="cs-visual"><img className="case-cover" src={project.image} width={1600} height={900} loading="lazy" decoding="async" alt={`${project.name}: ${visualLabel(project).toLowerCase()}`}/><figcaption>{visualLabel(project)}</figcaption></figure>
  </div>
}

export function InternshipPanel({ compact = false }: { compact?: boolean }) {
  const e = dossier.experience
  return <section className="intern" aria-label="Internship experience">
    <div className="intern-head"><div><span className="intern-flag">COMPLETED INTERNSHIP</span><h2 className="intern-role">{e.role}</h2><p className="intern-org">{e.company} · {e.location}</p></div><dl className="intern-meta"><div><dt>Dates</dt><dd><time dateTime={e.start}>3</time>–<time dateTime={e.end}>28 August 2026</time></dd></div><div><dt>Duration</dt><dd>{e.period}</dd></div><div><dt>Reference</dt><dd>{e.code}</dd></div><div><dt>Status</dt><dd>{e.status}</dd></div></dl></div>
    <p className="intern-desc">{e.description}</p>
    {compact
      ? <ul className="intern-themes">{e.weeks.map(w => <li key={w.week}><strong>{w.week}</strong>{w.theme}</li>)}</ul>
      : <><h3 className="intern-sub">Week-by-week timeline</h3><ol className="timeline">{e.weeks.map(w => <li key={w.week}><span className="tl-when">{w.week}</span><h4>{w.theme}</h4><ul className="stack-chips">{w.topics.map(t => <li key={t}>{t}</li>)}</ul><p className="tl-repos">{w.repos.map(r => <Ext key={r.url} href={r.url} label="repository">{r.label}</Ext>)}</p></li>)}</ol>
        <div className="intern-foot"><Link className="cs-link" to="/work/$slug" params={{ slug: e.collectionSlug }}>All 20 daily repositories <ArrowRight size={13} aria-hidden="true"/></Link><span className="link-missing">{e.certificate}</span></div></>}
  </section>
}

export function HobbyGroups() {
  return <div className="hobbies">{hobbyGroups.map(g => <div key={g.title}><h3>{g.title}</h3><ul>{g.items.map(i => <li key={i}>{i}</li>)}</ul></div>)}</div>
}

function EducationTimeline() {
  return <ol className="timeline">{dossier.education.map(ed => <li key={ed.year}><span className="tl-when">{ed.year}</span><h4>{ed.degree}</h4><p>{ed.name}</p></li>)}</ol>
}

export function AboutPage() {
  return <div className="page-width inner-page chapter-captain"><ChapterMark character="captain"/><span className="eyebrow"><T p="01 / S.H.I.E.L.D. FILE — ABOUT" r="About"/></span><h1><T p={<>The operator<br/>behind the code<span className="text-primary">.</span></>} r="About"/></h1>
    <div className="two about">
      <section aria-labelledby="about-name"><h2 id="about-name">{identity.name}</h2><p className="headline">{dossier.headline}</p><p className="body">{dossier.summary}</p><p className="body">{dossier.location}. {dossier.availability}</p>
        <div className="social-links"><a href={identity.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true"/>LinkedIn</a><a href={identity.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true"/>GitHub</a><a href={identity.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden="true"/>Instagram</a><a href={`mailto:${identity.email}`}><Mail size={16} aria-hidden="true"/>Email</a></div>
        <div className="page-links"><Button asChild><Link to="/skills">Skills</Link></Button><Button asChild variant="outline"><Link to="/experience">Experience</Link></Button><Button asChild variant="outline"><Link to="/resume">Résumé</Link></Button></div>
      </section>
      <section aria-labelledby="edu-title"><h2 id="edu-title">Education</h2><EducationTimeline/></section>
    </div>
    <section className="record-block" aria-labelledby="hobby-title"><h2 id="hobby-title">Beyond the code</h2><HobbyGroups/></section>
  </div>
}

export function ExperiencePage() {
  const x = dossier.extracurriculars
  return <div className="page-width inner-page chapter-panther"><ChapterMark character="panther"/><span className="eyebrow"><T p="04 / FIELD OPS — EXPERIENCE" r="Experience"/></span><h1>Experience<span className="text-primary">.</span></h1><p className="page-intro">Internship experience and campus involvement. This is an internship, not a full-time job.</p>
    <InternshipPanel/>
    <section className="record-block" aria-labelledby="involvement-title"><h2 id="involvement-title">Campus &amp; community involvement</h2>
      <dl className="record-list">
        <div><dt>Tech club</dt><dd>{x.club}</dd></div>
        <div><dt>Hackathons</dt><dd>{x.hackathons}</dd></div>
        <div><dt>Workshops</dt><dd>Attended workshops involving {x.workshops.join(', ')}.</dd></div>
        {dossier.events.map(ev => <div key={ev.title}><dt>Event</dt><dd>{ev.title} · {ev.status} · {ev.association}</dd></div>)}
        <div><dt>Availability</dt><dd>{dossier.availability}</dd></div>
      </dl>
    </section>
    <div className="page-links"><Button asChild><Link to="/work">Projects <ArrowRight aria-hidden="true"/></Link></Button><Button asChild variant="outline"><Link to="/certifications">Achievements</Link></Button></div>
  </div>
}

export function CertificationsSection({ page = false }: { page?: boolean }) {
  const ibm = dossier.achievements.filter(a => a.issuer === 'IBM SkillsBuild').length
  const Title = page ? 'h1' : 'h2'
  return <section className={page ? 'page-width inner-page chapter-thor' : 'sec page-width chapter-thor'} aria-labelledby="achievements-title">{page && <ChapterMark character="thor"/>}<span className="eyebrow"><T p="05 / HONOURS — ACHIEVEMENTS" r="Achievements"/></span><Title id="achievements-title"><T p={page ? <>Achievements<span className="text-primary">.</span></> : <>Earned, not given<span className="text-primary">.</span></>} r={page ? 'Achievements' : 'Certificates'}/></Title><p className="page-intro">IBM SkillsBuild — {ibm} certificates · {dossier.achievements.length} certificates in total. Open one to see its details and verification link.</p>
    <div className="certs">{dossier.achievements.map((a, i) => { const verify = 'verifyUrl' in a ? a.verifyUrl : undefined; return <details key={a.title} className="cert" open={page && i === 0}><summary><span className="cert-title">{a.title}</span><span className="cert-sub">{a.issuer} · <time dateTime={a.issuedIso}>{a.issued}</time></span><span className={verify ? 'cert-tag is-ok' : 'cert-tag'}>{verify ? 'Verifiable' : 'No public link'}</span></summary><div className="cert-body"><dl><div><dt>Recipient</dt><dd>{a.recipient}</dd></div><div><dt>Type</dt><dd>{a.note}</dd></div></dl><ul className="stack-chips">{a.skills.map(k => <li key={k}>{k}</li>)}</ul>{verify ? <a className="achievement-verify" href={verify} target="_blank" rel="noopener noreferrer">Verify credential <ArrowUpRight size={13} aria-hidden="true"/><span className="sr-only"> for {a.title} (opens in a new tab)</span></a> : <span className="link-missing">Verification link: not provided</span>}</div></details> })}</div>
    <div className="events-mini" aria-label="Events and participation"><span className="events-mini-eyebrow">EVENTS / PARTICIPATION</span>{dossier.events.map(ev => <div key={ev.title} className="event-entry"><span className="event-status">{ev.status}</span><div><p className="event-title">{ev.title}</p><p>{ev.association}</p></div></div>)}</div>
    {!page && <Button asChild variant="link" className="more"><Link to="/certifications">All achievements <ArrowRight aria-hidden="true"/></Link></Button>}
  </section>
}

export function ResumePage({ print = false }: { print?: boolean }) {
  const e = dossier.experience
  const featured = featuredSlugs.flatMap(slug => portfolioProjects.filter(p => p.slug === slug))
  useEffect(() => { if (!print) return; const id = window.setTimeout(() => window.print(), 600); return () => window.clearTimeout(id) }, [print])
  return <div className="page-width inner-page resume-page chapter-captain">
    <div className="no-print"><ChapterMark character="captain"/><span className="eyebrow">RÉSUMÉ</span><h1>Résumé<span className="text-primary only-p">.</span></h1><p className="page-intro">{resume.note}</p>
      <div className="page-links"><Button type="button" onClick={() => window.print()}><Download aria-hidden="true"/> Download PDF</Button><Button asChild variant="outline"><a href={`mailto:${identity.email}`}><Mail aria-hidden="true"/> Email Akshay</a></Button></div>
      <p className="cs-footnote">Download PDF opens your browser’s print dialog — choose “Save as PDF”.</p></div>
    <article className="resume-sheet" aria-label="Résumé preview">
      <header><h2>{identity.name}</h2><p className="rs-headline">{dossier.headline}</p><p className="rs-contact">{dossier.location} · <a href={`mailto:${identity.email}`}>{identity.email}</a> · <a href={identity.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/akshay-s-bharadwaj-71979b311</a> · <a href={identity.github} target="_blank" rel="noopener noreferrer">github.com/10ASB</a></p></header>
      <section><h3>Summary</h3><p>{dossier.intro}</p></section>
      <section><h3>Education</h3>{dossier.education.map(ed => <div className="rs-row" key={ed.year}><div><strong>{ed.degree}</strong><p>{ed.name}</p></div><span>{ed.year}</span></div>)}</section>
      <section><h3>Experience</h3><div className="rs-row"><div><strong>{e.role} — {e.company}</strong><p>{e.location} · {e.period} · {e.code} · {e.status}</p></div><span>{e.dates}</span></div><ul>{e.weeks.map(w => <li key={w.week}>{w.week}: {w.theme}</li>)}</ul></section>
      <section><h3>Projects</h3>{featured.map(p => <div className="rs-proj" key={p.slug}><strong>{p.name}</strong> <em>({p.status}{p.slug === 'agrifarm' ? ' — not deployed' : ''})</em><p>{p.tagline}</p>{p.stack.length > 0 && <p className="rs-small">{p.stack.join(' · ')}</p>}{p.githubUrl && <p className="rs-small"><a href={p.githubUrl} target="_blank" rel="noopener noreferrer">{p.githubUrl.replace('https://', '')}</a></p>}</div>)}</section>
      <section><h3>Skills</h3><dl className="rs-skills">{skillGroups.map(g => <div key={g}><dt>{g}</dt><dd>{skills.filter(s => s.group === g).map(s => `${s.name} (${s.level.toLowerCase()})`).join(', ')}</dd></div>)}</dl></section>
      <section><h3>Certifications</h3><ul>{dossier.achievements.map(a => <li key={a.title}>{a.title} — {a.issuer}, {a.issued}{'verifyUrl' in a && a.verifyUrl ? <> · <a href={a.verifyUrl} target="_blank" rel="noopener noreferrer">{a.verifyUrl.replace('https://www.', '')}</a></> : null}</li>)}</ul></section>
    </article>
  </div>
}

export function SkillsPage() {
  return <div className="page-width inner-page chapter-thor"><ChapterMark character="thor"/><span className="eyebrow"><T p="02 / TECH SPECS — SKILLS" r="Skills"/></span><h1>Skills<span className="text-primary">.</span></h1><p className="page-intro">Technical skills grouped by area, each linked to the project or repository behind it. Levels are honest labels — there are no percentages or proficiency scores.</p>
    <ul className="level-key" aria-label="What the levels mean">{skillLevels.map(l => <li key={l.level}><span className={`lvl lvl-${l.level.split(' ')[0]?.toLowerCase()}`}>{l.level}</span>{l.meaning}</li>)}</ul>
    <div className="skill-groups">{skillGroups.map(g => <section key={g} className="skill-group" aria-labelledby={`sg-${g.replace(/[^a-z]/gi, '')}`}><h2 id={`sg-${g.replace(/[^a-z]/gi, '')}`}>{g}</h2><ul>{skills.filter(s => s.group === g).map(s => <li key={s.name}><div><strong>{s.name}</strong><span className={`lvl lvl-${s.level.split(' ')[0]?.toLowerCase()}`}>{s.level}</span></div>{s.slug ? <Link to="/work/$slug" params={{ slug: s.slug }}>{s.evidence} <ArrowRight size={12} aria-hidden="true"/></Link> : s.url ? <Ext href={s.url}>{s.evidence}</Ext> : <span>{s.evidence}</span>}</li>)}</ul></section>)}</div>
  </div>
}
