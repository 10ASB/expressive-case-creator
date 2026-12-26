import { Link } from '@tanstack/react-router'
import { ArrowUpRight, Github, ImageOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChapterMark } from '@/components/chapter-mark'
import { dossier, skills, skillLevels, focusAreas, resume } from '@/lib/dossier'
import { identity } from '@/lib/identity'
import { NOT_PROVIDED, NO_LINK, screenshotSlots, visualLabel, type Project } from '@/lib/projects'

export const statusClass = (status: string) => `status-badge status-${status.toLowerCase().replace(' ', '-')}`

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
  return <div className="case-details">
    <p className="case-status"><span className={statusClass(project.status)}><i aria-hidden="true"/>Status: {project.status}</span>{d?.statusNote && <span className="case-status-note">{d.statusNote}</span>}</p>

    <section className="cs-grid" aria-label="Case study summary">
      <div className="cs-field"><h2>Problem</h2>{text(project.problem)}</div>
      <div className="cs-field"><h2>What I built</h2>{text(project.built)}{project.solution && project.solution !== project.built && !d?.workflow && <p>{project.solution}</p>}</div>
      <div className="cs-field"><h2>My contribution</h2>{text(project.contribution)}</div>
      <div className="cs-field"><h2>Technologies</h2>{project.stack.length ? <ul className="stack-chips">{project.stack.map(t => <li key={t}>{t}</li>)}</ul> : <p className="not-provided">Not provided</p>}</div>
      <div className="cs-field"><h2>Results</h2>{text(project.outcome)}</div>
      <div className="cs-field"><h2>Challenges &amp; solutions</h2>{text(project.challenges)}</div>
      <div className="cs-field"><h2>Repository</h2>{project.repos ? <ul className="cs-repos">{project.repos.map(r => <li key={r.url}><a className="cs-link" href={r.url} target="_blank" rel="noopener noreferrer">{r.label} <ArrowUpRight size={13} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul> : project.githubUrl ? <p><a className="cs-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer">{project.githubUrl.replace('https://', '')} <ArrowUpRight size={13} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a></p> : <p className="not-provided">{NO_LINK}</p>}</div>
      <div className="cs-field"><h2>Live demo</h2>{project.liveUrl ? <p><a className="cs-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer">{project.liveUrl.replace('https://', '')} <ArrowUpRight size={13} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a></p> : <p className="not-provided">{NO_LINK}</p>}</div>
      {project.architecture && <div className="cs-field cs-wide"><h2>Architecture</h2><ol className="cs-arch">{project.architecture.map(a => <li key={a}>{a}</li>)}</ol></div>}
      {project.research && !d?.split && <div className="cs-field cs-wide"><h2>Background &amp; data</h2><p>{project.research}</p></div>}
    </section>

    {d?.workflow && <section className="cs-block" aria-labelledby="cs-workflow"><h2 id="cs-workflow">{d.benchmark ? 'Run 1 — supervised classification: model & training workflow' : 'Model & training workflow'}</h2><ol className="cs-workflow">{d.workflow.map((w, i) => <li key={w.step}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><strong>{w.step}</strong><p>{w.text}</p></li>)}</ol></section>}

    {d?.split && <section className="cs-block" aria-labelledby="cs-split"><h2 id="cs-split">{d.benchmark ? 'Run 1 — dataset split' : 'Dataset split'}</h2><div className="cs-split" role="img" aria-label={`Dataset split: ${d.split.map(s => `${s.count} ${s.label.toLowerCase()} images`).join(', ')}`}>{d.split.map(s => <div key={s.label} style={{ flexGrow: s.count }}><strong>{s.count}</strong><span>{s.label}</span></div>)}</div><p className="cs-footnote">Image counts per split, drawn to scale ({total} images in total).</p></section>}

    {d?.metrics && <section className="cs-block" aria-labelledby="cs-metrics"><h2 id="cs-metrics">{d.benchmark ? 'Run 1 — reported results' : 'Reported results'}</h2><dl className="cs-metrics">{d.metrics.map(m => <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd><small>{m.scope}</small></div>)}</dl>{d.caveat && <p className="cs-caveat" role="note"><strong>Read with care.</strong> {d.caveat}</p>}</section>}

    {d?.benchmark && <section className="cs-block" aria-labelledby="cs-bench"><h2 id="cs-bench">Run 2 — {d.benchmark.title}</h2><p className="cs-footnote">{d.benchmark.intro}</p><div className="cs-table-wrap"><table className="cs-table"><caption className="sr-only">Test images flagged as defective, by group</caption><thead><tr><th scope="col">Group</th><th scope="col">Test images</th><th scope="col">Flagged</th></tr></thead><tbody>{d.benchmark.rows.map(r => <tr key={r.group}><th scope="row">{r.group}</th><td>{r.total}</td><td>{r.flagged}</td></tr>)}</tbody></table></div><p className="cs-footnote">{d.benchmark.metrics}</p><p className="cs-caveat" role="note"><strong>Read with care.</strong> {d.benchmark.caveat}</p></section>}

    {d?.days && <section className="cs-block" aria-labelledby="cs-days"><h2 id="cs-days">Daily repositories</h2><div className="cs-days">{d.days.map(w => <div key={w.week}><h3>{w.week}</h3><ol>{w.items.map(i => <li key={i.day}><span aria-hidden="true">{i.day}</span><a className="cs-link" href={i.url} target="_blank" rel="noopener noreferrer">{i.topic} <ArrowUpRight size={12} aria-hidden="true"/><span className="sr-only"> (Day {i.day} repository, opens in a new tab)</span></a></li>)}</ol></div>)}</div></section>}

    {d?.roles && <section className="cs-block" aria-labelledby="cs-roles"><h2 id="cs-roles">Roles &amp; access (in scope)</h2><dl className="cs-roles">{d.roles.map(r => <div key={r.name}><dt>{r.name}</dt><dd>{r.access}</dd></div>)}</dl></section>}

    {d?.modules && <section className="cs-block" aria-labelledby="cs-modules"><h2 id="cs-modules">Modules in scope</h2>{d.modulesNote && <p className="cs-footnote">{d.modulesNote}</p>}<ul className="cs-modules">{d.modules.map(m => <li key={m}><span>{m}</span><em>Planned</em></li>)}</ul></section>}

    {slots.length > 0 && <section className="cs-block" aria-labelledby="cs-artifacts"><h2 id="cs-artifacts">{d?.slots ? 'Screens & artifacts' : 'Add project screenshots'}</h2><p className="cs-footnote">These slots stay empty until genuine files are supplied. Nothing here is generated or mocked up.</p><ul className="artifact-slots">{slots.map(s => <PlaceholderSlot key={s.title} {...s}/>)}</ul></section>}

    <figure className="cs-visual"><img className="case-cover" src={project.image} width={1536} height={1024} loading="lazy" alt={`${project.name}: ${visualLabel(project).toLowerCase()}`}/><figcaption>{visualLabel(project)}</figcaption></figure>
  </div>
}

export function InternshipPanel() {
  const e = dossier.experience
  return <section className="featured-internship" aria-label="Internship experience"><div className="featured-body"><span className="featured-flag">INTERNSHIP EXPERIENCE</span><h2>{e.role}</h2><p className="featured-org">{e.company} · {e.location}</p><p className="featured-desc">{e.description}</p></div><div className="featured-meta"><div><span>DATES</span><p>{e.dates}</p></div><div><span>DURATION</span><p>{e.period}</p></div><div><span>REFERENCE</span><p>{e.code}</p></div><div><span>STATUS</span><p className="featured-status">{e.status}</p></div></div></section>
}

export function ExperiencePage() {
  const x = dossier.extracurriculars
  const e = dossier.experience
  return <div className="page-width inner-page chapter-panther"><ChapterMark character="panther"/><span className="eyebrow">FIELD EXPERIENCE</span><h1>Experience<span className="text-primary">.</span></h1><p className="page-intro">Internship experience and campus involvement. This is an internship, not a full-time job.</p>
    <InternshipPanel/>
    <section className="record-block" aria-labelledby="weeks-title"><h2 id="weeks-title">Week-by-week timeline</h2>
      <dl className="record-list">{e.weeks.map(w => <div key={w.week}><dt>{w.week}</dt><dd><strong>{w.theme}</strong><br/>{w.topics.join(' · ')}<br/>{w.repos.map((r, i) => <span key={r.url}>{i > 0 && ' · '}<a className="cs-link" href={r.url} target="_blank" rel="noopener noreferrer">{r.label}<span className="sr-only"> (opens in a new tab)</span></a></span>)}</dd></div>)}
        <div><dt>Daily work</dt><dd><Link className="cs-link" to="/work/$slug" params={{ slug: e.collectionSlug }}>All 20 daily repositories</Link></dd></div>
        <div><dt>Certificate</dt><dd className="not-provided">{e.certificate}</dd></div>
      </dl>
    </section>
    <section className="record-block" aria-labelledby="involvement-title"><h2 id="involvement-title">Campus &amp; community involvement</h2>
      <dl className="record-list">
        <div><dt>Tech club</dt><dd>{x.club}</dd></div>
        <div><dt>Hackathons</dt><dd>{x.hackathons}</dd></div>
        <div><dt>Workshops</dt><dd>Attended workshops involving {x.workshops.join(', ')}.</dd></div>
        {dossier.events.map(ev => <div key={ev.title}><dt>Event</dt><dd>{ev.title} · {ev.status} · {ev.association}</dd></div>)}
        <div><dt>Availability</dt><dd>{dossier.availability}</dd></div>
      </dl>
    </section>
    <div className="page-links"><Button asChild><Link to="/work">Featured projects <ArrowUpRight aria-hidden="true"/></Link></Button><Button asChild variant="outline"><Link to="/certifications">Certifications</Link></Button></div>
  </div>
}

export function CertificationsSection({ page = false }: { page?: boolean }) {
  const ibm = dossier.achievements.filter(a => a.issuer === 'IBM SkillsBuild').length
  const Title = page ? 'h1' : 'h2'
  const Item = page ? 'h2' : 'h3'
  return <section className={page ? 'achievements page-width inner-page chapter-thor' : 'achievements page-width chapter-thor'} aria-labelledby="achievements-title">{page && <ChapterMark character="thor"/>}<span className="eyebrow">CERTIFICATIONS</span><Title id="achievements-title">{page ? 'Certifications' : 'Earned, not given'}<span className="text-primary">.</span></Title><p className="cert-summary">IBM SkillsBuild — {ibm} certificates · {dossier.achievements.length} certificates in total.</p>
    <div className="achievement-list">{dossier.achievements.map(a => <article key={a.title} className="achievement-card"><div className="achievement-seal" aria-hidden="true"><span>✦</span></div><div className="achievement-body"><span className="achievement-kicker">CERTIFICATE OF COMPLETION</span><Item className="achievement-title">{a.title}</Item><dl><div><dt>Issuer</dt><dd>{a.issuer}</dd></div><div><dt>Issued</dt><dd><time dateTime={a.issuedIso}>{a.issued}</time></dd></div><div><dt>Recipient</dt><dd>{a.recipient}</dd></div></dl><ul>{a.skills.map(k => <li key={k}>{k}</li>)}</ul>{'verifyUrl' in a && a.verifyUrl ? <a className="achievement-verify" href={a.verifyUrl} target="_blank" rel="noopener noreferrer">Verify credential <ArrowUpRight size={12} aria-hidden="true"/><span className="sr-only"> for {a.title} (opens in a new tab)</span></a> : <span className="link-missing">Verification link: not provided</span>}</div></article>)}</div>
    <div className="events-mini" aria-label="Events and participation"><span className="events-mini-eyebrow">EVENTS / PARTICIPATION</span>{dossier.events.map(ev => <div key={ev.title} className="event-entry"><span className="event-status">{ev.status}</span><div><Item className="event-title">{ev.title}</Item><p>{ev.association}</p></div></div>)}</div>
    {!page && <Button asChild variant="link" className="mt-6"><Link to="/certifications">Open certifications page <ArrowUpRight aria-hidden="true"/></Link></Button>}
  </section>
}

export function ResumePage() {
  const ibm = dossier.achievements.filter(a => a.issuer === 'IBM SkillsBuild').length
  return <div className="page-width inner-page chapter-captain"><ChapterMark character="captain"/><span className="eyebrow">RÉSUMÉ</span><h1>Résumé<span className="text-primary">.</span></h1>
    <section className="resume-status" aria-labelledby="resume-status-title"><span className="featured-flag">PDF STATUS</span><h2 id="resume-status-title">{resume.status}</h2><p>{resume.note}</p><span className="link-missing">Résumé PDF: not available yet</span><div className="page-links"><Button asChild><Link to="/recruiter">Open the printable Recruiter view <ArrowUpRight aria-hidden="true"/></Link></Button></div></section>
    <section className="record-block" aria-labelledby="resume-glance"><h2 id="resume-glance">At a glance</h2>
      <dl className="record-list">
        <div><dt>Profile</dt><dd>{identity.name} — {dossier.title}. {dossier.location}.</dd></div>
        <div><dt>Education</dt><dd>{dossier.education[0]?.degree}, {dossier.education[0]?.name} ({dossier.education[0]?.year}).</dd></div>
        <div><dt>Experience</dt><dd>{dossier.experience.role} — {dossier.experience.dates}, {dossier.experience.period} at {dossier.experience.company}, {dossier.experience.location}. Status: {dossier.experience.status}. <Link className="cs-link" to="/experience">View experience</Link></dd></div>
        <div><dt>Certifications</dt><dd>IBM SkillsBuild — {ibm} certificates. <Link className="cs-link" to="/certifications">View certifications</Link></dd></div>
        <div><dt>Skills</dt><dd>Listed with honest levels and the project behind each one. <Link className="cs-link" to="/skills">View skills</Link></dd></div>
        <div><dt>Projects</dt><dd><Link className="cs-link" to="/work">Featured projects</Link> · <Link className="cs-link" to="/work/other">Other projects</Link></dd></div>
        <div><dt>Contact</dt><dd><a className="cs-link" href={`mailto:${identity.email}`}>{identity.email}</a> · <a className="cs-link" href={identity.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a> · <a className="cs-link" href={identity.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></dd></div>
      </dl>
    </section>
  </div>
}

export function SkillsPage() {
  return <div className="page-width inner-page chapter-thor"><ChapterMark character="thor"/><span className="eyebrow">02 / TECH SPECS — SKILLS</span><h1>Skills<span className="text-primary">.</span></h1><p className="page-intro">Every skill is listed with the project or coursework behind it. Levels are honest labels — there are no percentages or proficiency scores.</p>
    <div className="skills-deck">{skillLevels.map(g => <section key={g.level} className="skill-tier" aria-labelledby={`level-${g.level.replace(/ /g, '-')}`}><div className="section-heading"><h2 id={`level-${g.level.replace(/ /g, '-')}`}>{g.level}</h2><span>{g.meaning}</span></div><ul className="skill-evidence">{skills.filter(s => s.level === g.level).map(s => <li key={s.name}><strong>{s.name}</strong>{s.slug ? <Link to="/work/$slug" params={{ slug: s.slug }}>{s.evidence}</Link> : <span>{s.evidence}</span>}</li>)}</ul></section>)}</div>
    <section className="record-block" aria-labelledby="focus-title"><h2 id="focus-title">Focus areas</h2><ul className="focus-list">{focusAreas.map(f => <li key={f.name}><strong>{f.name}</strong><span>{f.evidence}</span></li>)}</ul></section>
  </div>
}
