import { createContext, useContext, useEffect, useState, useRef, lazy, Suspense, type ReactNode } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { Github, Mail, Linkedin, Instagram, ArrowUpRight, ArrowRight, Menu, X, Download, Upload, Pencil, Check, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { portfolioProjects, featuredSlugs, isFeatured, isConceptArt, projectNumber, projectStatuses, statusSlug, type Project } from '@/lib/projects'
import { ProjectLinks, CaseDetails, CertificationsSection, InternshipPanel, HobbyGroups, statusClass } from '@/components/sections'
import { identity, contactMailto } from '@/lib/identity'
import { dossier, skillStrip } from '@/lib/dossier'
import { GithubActivity } from '@/components/github-activity'
import { ChapterMark } from '@/components/chapter-mark'
import { LiveViewers } from '@/components/live-viewers'
import { WebGLGuard } from '@/components/webgl-guard'
import { ModeSwitch, T, useMode } from '@/lib/mode'
import { reactorTelemetry, standardTelemetry, isBirthday } from '@/lib/birthday'

const FutureScene = lazy(() => import('@/components/future-scene'))
const CinematicFx = lazy(() => import('@/components/cinematic-fx'))

/** Static metallic reactor: server-rendered so it shows at once, and the fallback when 3D is unavailable. */
function FlatReactor() {
  const [b, setB] = useState(false)
  useEffect(() => setB(isBirthday()), [])
  const c = b ? '#FFD700' : 'var(--primary)', a = b ? '#ED1D24' : 'var(--scene-highlight)'
  return <div className="flat-reactor" role="img" aria-label="Arc reactor"><svg viewBox="-125 -125 250 250">
    <defs>
      <linearGradient id="fr-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1f3f6"/><stop offset=".45" stopColor="#8b939e"/><stop offset="1" stopColor="#2a2d33"/></linearGradient>
      <linearGradient id="fr-copper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4a1e"/><stop offset=".5" stopColor="#d99a5b"/><stop offset="1" stopColor="#7a4a1e"/></linearGradient>
      <radialGradient id="fr-glow"><stop offset="0" stopColor={c} stopOpacity=".55"/><stop offset="1" stopColor={c} stopOpacity="0"/></radialGradient>
    </defs>
    <circle r="124" fill="url(#fr-glow)"/>
    <circle r="110" fill="#111316" stroke="url(#fr-metal)" strokeWidth="9"/>
    {Array.from({ length: 12 }, (_, i) => <circle key={i} r="2.6" cx="0" cy="-110" fill="#1b1d22" stroke="#c9ced6" strokeWidth=".8" transform={`rotate(${i * 30 + 15})`}/>)}
    <circle r="98" fill={a} opacity=".9"/>
    <circle r="98" fill="none" stroke={c} strokeWidth="2.5"/>
    {Array.from({ length: 10 }, (_, i) => <g key={i} transform={`rotate(${i * 36})`}>
      <rect x="-11" y="-92" width="22" height="28" rx="2" fill="url(#fr-metal)" stroke="#16181c" strokeWidth="1.5"/>
      {[-87, -80, -73].map(y => <rect key={y} x="-12.5" y={y} width="25" height="4" fill="url(#fr-copper)"/>)}
      <rect x="-3" y="-90" width="6" height="24" rx="1" fill={c}/>
    </g>)}
    <circle r="60" fill="#0c0d10" stroke="url(#fr-metal)" strokeWidth="6"/>
    <circle r="52" fill="none" stroke={c} strokeWidth="1.5" opacity=".8"/>
    <polygon points="-47,-27 47,-27 0,54" fill="none" stroke="url(#fr-metal)" strokeWidth="9" strokeLinejoin="round"/>
    <polygon points="-34,-19.500 34,-19.500 0,39" fill={c}/>
  </svg></div>
}
function ReactorTelemetry() { const [t, setT] = useState(standardTelemetry); useEffect(() => setT(reactorTelemetry()), []); return <div className={t.birthday ? 'reactor-telemetry is-birthday' : 'reactor-telemetry'}><span>{t.label}</span><strong>{t.status}</strong><span>{t.detail}</span></div> }
/** The 3D reactor loads only in Protocol mode on larger screens with motion allowed; the static one is always there first. */
function ReactorStage() {
  const { mode, ready } = useMode()
  const [three, setThree] = useState(false)
  const [live, setLive] = useState(false)
  useEffect(() => {
    if (!ready || mode !== 'protocol' || !matchMedia('(min-width: 761px)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) { setThree(false); setLive(false); return }
    const id = window.setTimeout(() => setThree(true), 250)
    return () => window.clearTimeout(id)
  }, [mode, ready])
  return <div className={live ? 'reactor-stage is-live' : 'reactor-stage'}><FlatReactor/>{three && <WebGLGuard><Suspense fallback={null}><FutureScene onReady={() => setLive(true)}/></Suspense></WebGLGuard>}<ReactorTelemetry/></div>
}

const ProjectContext = createContext<{ projects: Project[]; update: (project: Project) => void }>({ projects: portfolioProjects, update: () => {} })
export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState(portfolioProjects)
  return <ProjectContext.Provider value={{ projects, update: (project) => setProjects(old => old.map(p => p.slug === project.slug ? project : p)) }}>{children}</ProjectContext.Provider>
}
/** Plain labels for everyone; the themed subtitle shows in Protocol mode only. */
export const navItems = [
  { to: '/', label: 'Home', sub: 'Protocol ASB-10' },
  { to: '/about', label: 'About', sub: 'S.H.I.E.L.D. File' },
  { to: '/skills', label: 'Skills', sub: 'Tech Specs' },
  { to: '/work', label: 'Projects', sub: 'Field Deployments' },
  { to: '/experience', label: 'Experience', sub: 'Field Ops' },
  { to: '/certifications', label: 'Achievements', sub: 'Honours' },
  { to: '/assistant', label: 'Assistant', sub: 'J.A.R.V.I.S.' },
  { to: '/contact', label: 'Contact', sub: 'Comms Channel' },
] as const
export function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => { if (!open) return; const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey) }, [open])
  return <header className="hdr"><div className="hdr-in page-width">
    <Link to="/" className="wordmark" aria-label="Akshay S Bharadwaj home"><span className="mini-reactor only-p" aria-hidden="true"/>ASB<span className="brand-code only-p" aria-hidden="true">/ 10</span></Link>
    <nav id="main-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">{navItems.map(item => <Link to={item.to} key={item.to} activeOptions={{ exact: item.to === '/' }} activeProps={{ className: 'nav-active', 'aria-current': 'page' }} onClick={() => setOpen(false)}>{item.label}<small className="only-p" aria-hidden="true">{item.sub}</small></Link>)}</nav>
    <ModeSwitch/>
    <Button variant="ghost" size="icon" className="nav-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</Button>
  </div></header>
}
function SocialLinks() {
  return <div className="social-links"><a href={identity.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} aria-hidden="true"/>LinkedIn <ArrowUpRight size={13} aria-hidden="true"/></a><a href={identity.github} target="_blank" rel="noopener noreferrer"><Github size={16} aria-hidden="true"/>GitHub <ArrowUpRight size={13} aria-hidden="true"/></a><a href={identity.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={16} aria-hidden="true"/>Instagram <ArrowUpRight size={13} aria-hidden="true"/></a><a href={`mailto:${identity.email}`}><Mail size={16} aria-hidden="true"/>Email <ArrowUpRight size={13} aria-hidden="true"/></a></div>
}
export function Footer() { return <footer className="page-width site-footer"><Link to="/" className="wordmark">ASB<span className="brand-code only-p" aria-hidden="true">/ 10</span></Link><span>{identity.name}</span><LiveViewers/><SocialLinks/></footer> }

/** One short intro on the first Protocol visit of a session; it ends by itself and can be skipped. */
function IntroOverlay() {
  const close = () => document.documentElement.removeAttribute('data-intro')
  useEffect(() => { if (!document.documentElement.hasAttribute('data-intro')) return; const id = window.setTimeout(close, 2300); return () => window.clearTimeout(id) }, [])
  return <div className="intro" role="dialog" aria-label="Protocol ASB-10 intro"><div className="intro-ring" aria-hidden="true"/><p>PROTOCOL ASB-10</p><strong>Initialising interface</strong><button type="button" onClick={close}>Skip intro</button></div>
}
/** A soft light that follows the cursor in Protocol mode (mouse only, never with reduced motion). */
function CursorLight() {
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0, x = 0, y = 0
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; if (!frame) frame = requestAnimationFrame(() => { frame = 0; const s = document.documentElement.style; s.setProperty('--mx', `${x}px`); s.setProperty('--my', `${y}px`) }) }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame) }
  }, [])
  return <div className="cursor-light" aria-hidden="true"/>
}
export function SiteChrome({ children }: { children: ReactNode }) {
  const { mode, ready } = useMode()
  const path = useRouterState({ select: s => s.location.pathname })
  return <>
    <IntroOverlay/><CursorLight/>
    {ready && mode === 'protocol' && <WebGLGuard><Suspense fallback={null}><CinematicFx/></Suspense></WebGLGuard>}
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Header/>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer/>
    {path !== '/assistant' && <Link to="/assistant" className="jarvis-launcher" aria-label="Open the assistant"><span className="mini-reactor only-p" aria-hidden="true"/><T p="J.A.R.V.I.S." r="Ask the assistant"/><span className="signal-dot" aria-hidden="true"/></Link>}
  </>
}

function HeroActions() {
  return <div className="hero-actions">
    <Button asChild className="hero-cta"><Link to="/work">View projects <ArrowRight aria-hidden="true"/></Link></Button>
    <Button asChild variant="outline"><Link to="/resume"><FileText aria-hidden="true"/> Résumé</Link></Button>
    <Button asChild variant="outline"><Link to="/resume" search={{ print: 1 }}><Download aria-hidden="true"/> Download PDF</Link></Button>
    <Button asChild variant="ghost"><a href={identity.github} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true"/> GitHub<span className="sr-only"> (opens in a new tab)</span></a></Button>
    <Button asChild variant="ghost"><a href={identity.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true"/> LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></Button>
    <Button asChild variant="ghost"><a href={`mailto:${identity.email}`}><Mail aria-hidden="true"/> Email</a></Button>
  </div>
}
const artTag = (p: Project) => p.slug === 'ittige' ? 'Concept art' : isConceptArt(p) ? 'Diagram' : p.slug === 'speak-easy-global' ? 'Preview image' : 'Screenshot'
export function ProjectCard({ project, as: H = 'h3' }: { project: Project; as?: 'h2' | 'h3' }) {
  return <article className="pc">
    <Link to="/work/$slug" params={{ slug: project.slug }} className="pc-media" tabIndex={-1} aria-hidden="true"><img src={project.image} width={1600} height={900} loading="lazy" decoding="async" alt=""/><span className="pc-num">{projectNumber(project.slug)}</span><span className="pc-art">{artTag(project)}</span></Link>
    <div className="pc-body">
      <div className="pc-top"><span className={statusClass(project.status)}><i aria-hidden="true"/>{project.status}{project.slug === 'agrifarm' ? ' — not deployed' : ''}</span>{isFeatured(project) && <span className="pc-feat">Featured</span>}{project.year && <span className="pc-year">{project.year}</span>}</div>
      <H className="pc-title"><Link to="/work/$slug" params={{ slug: project.slug }}>{project.name}</Link></H>
      <p className="pc-text">{project.tagline}</p>
      {project.stack.length > 0 && <ul className="stack-chips" aria-label="Technologies">{project.stack.slice(0, 6).map(t => <li key={t}>{t}</li>)}</ul>}
      <div className="pc-links"><Link to="/work/$slug" params={{ slug: project.slug }} aria-label={`Case study: ${project.name}`}>Case study <ArrowRight size={14} aria-hidden="true"/></Link>{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={14} aria-hidden="true"/> Code<span className="sr-only"> for {project.name} (opens in a new tab)</span></a>}{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={14} aria-hidden="true"/><span className="sr-only"> of {project.name} (opens in a new tab)</span></a>}</div>
    </div>
  </article>
}

export function HomePage() {
  const { projects } = useContext(ProjectContext)
  const featured = featuredSlugs.flatMap(slug => projects.filter(p => p.slug === slug))
  const edu = dossier.education[0]
  return <>
    <section className="p-hero page-width only-p" aria-label="Introduction">
      <div className="p-hero-text"><p className="kicker"><span className="signal-dot" aria-hidden="true"/> PROTOCOL ASB-10 · SYSTEM ONLINE</p><h1>Akshay S<br/>Bharadwaj<span className="text-primary">.</span></h1><p className="headline">{dossier.headline}</p><p className="lede">{dossier.intro}</p><HeroActions/></div>
      <ReactorStage/>
    </section>
    <section className="r-hero page-width only-r" aria-label="Introduction">
      <div className="r-avatar" aria-hidden="true">ASB</div>
      <div><h1>{identity.name}</h1><p className="headline">{dossier.headline}</p><p className="lede">{dossier.intro}</p><p className="r-meta">{dossier.location} · Available for his next internship</p><HeroActions/></div>
    </section>
    <nav className="quick page-width only-r" aria-label="Quick links">{[{ to: '/work', t: 'Projects', d: `${projects.length} projects, featured first` }, { to: '/experience', t: 'Experience', d: 'Machine Learning Intern, 4 weeks' }, { to: '/resume', t: 'Résumé', d: 'Preview or save as PDF' }, { to: '/contact', t: 'Contact', d: identity.email }].map(q => <Link key={q.to} to={q.to}><strong>{q.t} <ArrowRight size={15} aria-hidden="true"/></strong><span>{q.d}</span></Link>)}</nav>
    <section className="strip" aria-label="Core skills"><ul className="page-width">{skillStrip.map(s => <li key={s}>{s}</li>)}<li><Link to="/skills">All skills <ArrowRight size={13} aria-hidden="true"/></Link></li></ul></section>
    <section className="sec page-width chapter-captain only-p"><ChapterMark character="captain"/><div className="two"><div><span className="eyebrow">01 / S.H.I.E.L.D. FILE — ABOUT</span><h2>Always learning.<br/><span className="text-primary">Relentlessly curious.</span></h2><p className="body">{dossier.summary}</p><Button asChild variant="link" className="more"><Link to="/about">About me <ArrowRight aria-hidden="true"/></Link></Button></div><dl className="readouts"><div><dt>Education</dt><dd>{edu?.name}<small>{edu?.degree}</small></dd></div><div><dt>Last assignment</dt><dd>{dossier.experience.role}, {dossier.experience.company}<small>{dossier.experience.dates} · {dossier.experience.period}</small></dd></div><div><dt>Focus</dt><dd>Computer vision · Deep learning · ML deployment</dd></div></dl></div></section>
    <section className="sec page-width chapter-spider" aria-labelledby="featured-title"><ChapterMark character="spider"/><div className="sec-head"><div><span className="eyebrow"><T p="03 / FIELD DEPLOYMENTS — PROJECTS" r="Selected work"/></span><h2 id="featured-title">Featured projects</h2></div><Button asChild variant="outline"><Link to="/work">All {projects.length} projects <ArrowRight aria-hidden="true"/></Link></Button></div><div className="pc-grid">{featured.map(p => <ProjectCard key={p.slug} project={p}/>)}</div></section>
    <section className="sec page-width chapter-panther" aria-labelledby="exp-title"><ChapterMark character="panther"/><div className="sec-head"><div><span className="eyebrow"><T p="04 / FIELD OPS — EXPERIENCE" r="Experience"/></span><h2 id="exp-title">Internship experience</h2></div><Button asChild variant="outline"><Link to="/experience">Week-by-week timeline <ArrowRight aria-hidden="true"/></Link></Button></div><InternshipPanel compact/></section>
    <CertificationsSection/>
    <section className="sec page-width chapter-vision"><ChapterMark character="vision"/><div className="two"><div><span className="eyebrow"><T p="06 / J.A.R.V.I.S. — ASSISTANT" r="Assistant"/></span><h2><T p={<>Your questions.<br/>J.A.R.V.I.S.’s answers.</>} r="Ask about his work"/></h2><p className="body">An AI assistant that answers from the same verified details as this site: projects, skills, internship and résumé.</p><Button asChild className="more"><Link to="/assistant"><span className="mini-reactor only-p" aria-hidden="true"/> Ask the assistant <ArrowRight aria-hidden="true"/></Link></Button></div><GithubActivity/></div></section>
    <section className="sec page-width chapter-thor only-p" aria-labelledby="hobby-title"><ChapterMark character="thor"/><span className="eyebrow">ASGARD PURSUITS — BEYOND THE CODE</span><h2 id="hobby-title">Worthy of the hammer<span className="text-primary">.</span></h2><HobbyGroups/></section>
    <section className="contact-band chapter-strange"><div className="page-width"><ChapterMark character="strange"/><span className="eyebrow"><T p="07 / COMMS CHANNEL — OPEN" r="Contact"/></span><Link to="/contact" className="big-contact"><T p={<>Let’s build<br/>something intelligent.</>} r="Get in touch"/> <ArrowUpRight aria-hidden="true"/></Link><p>{dossier.availability}</p></div></section>
  </>
}
export function ProjectsPage({ status }: { status?: string }) {
  const { projects } = useContext(ProjectContext)
  const active = projectStatuses.find(s => statusSlug(s) === status)
  const list = active ? projects.filter(p => p.status === active) : projects
  return <div className="page-width inner-page chapter-spider"><ChapterMark character="spider"/><span className="eyebrow"><T p="03 / FIELD DEPLOYMENTS — PROJECTS" r="Projects"/></span><h1>Projects<span className="count"> / {String(projects.length).padStart(2, '0')}</span></h1><p className="page-intro">Featured work first, then everything else. Every project carries an honest status, and pictures are real screens only where marked — the rest are explanatory diagrams.</p>
    <nav className="filters" aria-label="Filter projects by status"><Link to="/work" className={active ? 'filter' : 'filter active'} {...(active ? {} : { 'aria-current': 'true' as const })}>All <span>{projects.length}</span></Link>{projectStatuses.map(s => <Link key={s} to="/work" search={{ status: statusSlug(s) }} className={active === s ? 'filter active' : 'filter'} {...(active === s ? { 'aria-current': 'true' as const } : {})}>{s} <span>{projects.filter(p => p.status === s).length}</span></Link>)}</nav>
    <p className="sr-only" role="status">Showing {list.length} of {projects.length} projects{active ? ` with status ${active}` : ''}.</p>
    <div className="pc-grid">{list.map(p => <ProjectCard key={p.slug} project={p} as="h2"/>)}</div>
  </div>
}
export function CaseStudy({ slug }: { slug: string }) {
  const { projects, update } = useContext(ProjectContext)
  const project = projects.find(p => p.slug === slug)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<Project | undefined>(project)
  const importInput = useRef<HTMLInputElement>(null)
  const [importError, setImportError] = useState('')
  async function importProject(file?: File) {
    if (!file || !project) return
    try {
      const data: unknown = JSON.parse(await file.text())
      if (!data || typeof data !== 'object') throw new Error('Invalid case study')
      const record = data as Record<string, unknown>
      const fields = ['name', 'tagline', 'category', 'year', 'image', 'role', 'duration', 'problem', 'research', 'solution', 'outcome'] as const
      if (fields.some(field => typeof record[field] !== 'string')) throw new Error('Invalid case study')
      if (typeof record['image'] !== 'string' || !(/^(data:image\/(png|jpeg|webp|gif);base64,|https:\/\/|\/)/.test(record['image']))) throw new Error('Invalid image')
      update({ ...project, ...Object.fromEntries(fields.map(field => [field, record[field]])), slug: project.slug } as Project)
      setImportError('')
    } catch { setImportError('Choose a valid downloaded case-study JSON file.') }
  }
  const nextProject = projects[(projects.findIndex(p => p.slug === slug) + 1) % projects.length]
  if (!project) return <div className="page-width inner-page"><h1>Project not found.</h1><Button asChild><Link to="/work">Back to projects <ArrowRight/></Link></Button></div>
  function exportProject() { if (!project) return; const url = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = `${project.slug}-case-study.json`; a.click(); URL.revokeObjectURL(url) }
  return <div className="page-width case-page chapter-spider"><div className="case-top"><Link to="/work">← All projects</Link><div className="flex gap-2"><input ref={importInput} type="file" accept=".json,application/json" className="hidden" aria-label="Import case-study file" onChange={e => { void importProject(e.target.files?.[0]); e.target.value = '' }}/><Button variant="ghost" size="icon" title="Import case study" aria-label="Import case study" onClick={() => importInput.current?.click()}><Upload/></Button><Button variant="ghost" size="icon" title="Download case study" aria-label="Download case study" onClick={exportProject}><Download/></Button><Button variant="outline" onClick={() => { setDraft(project); setEditing(true) }}><Pencil/> Edit project</Button></div></div>{importError && <p role="alert" className="text-destructive mb-5">{importError}</p>}<span className="eyebrow">PROJECT {projectNumber(project.slug)} · {isFeatured(project) ? 'FEATURED CASE STUDY' : 'CASE STUDY'} · {project.category}</span><h1>{project.name}<span className="text-primary">.</span></h1><p className="case-tagline">{project.tagline}</p><ProjectLinks project={project} labelled/><div className="case-facts">{project.role && <div><span>ROLE</span><p>{project.role}</p></div>}{project.duration && <div><span>TIMELINE</span><p>{project.duration}</p></div>}{project.year && <div><span>YEAR</span><p>{project.year}</p></div>}<div><span>FOCUS</span><p>{project.category}</p></div></div><CaseDetails project={project}/><div className="next-project"><span>NEXT PROJECT</span><Link to="/work/$slug" params={{slug: nextProject?.slug ?? project.slug}}>{nextProject?.name} <ArrowUpRight/></Link></div><Dialog open={editing} onOpenChange={setEditing}><DialogContent className="editor-dialog"><DialogTitle>Edit case study</DialogTitle><DialogDescription>Session preview only. Download your changes to keep a copy; import them to restore.</DialogDescription>{draft && <form onSubmit={e => { e.preventDefault(); update(draft); setEditing(false) }}><div className="editor-fields">{(['name','tagline','category','year','role','duration','problem','research','solution','outcome'] as const).map(field => <label key={field}>{field === 'tagline' ? 'Project summary' : field}{['problem','research','solution','outcome'].includes(field) ? <textarea required={field !== 'research'} value={draft[field]} onChange={e => setDraft({...draft, [field]: e.target.value})}/> : <input required={field !== 'role' && field !== 'duration'} value={draft[field]} onChange={e => setDraft({...draft, [field]: e.target.value})}/>}</label>)}<label>Project image<input type="file" accept="image/*" onChange={e => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { if (typeof reader.result === 'string') setDraft({...draft, image: reader.result}) }; reader.readAsDataURL(file) }}/></label></div><Button type="submit" className="w-full mt-5"><Check/> Apply changes</Button></form>}</DialogContent></Dialog></div>
}
export function ContactPage() {
  return <div className="page-width inner-page contact-page chapter-strange"><ChapterMark character="strange"/><span className="eyebrow"><T p="07 / COMMS CHANNEL — CONTACT" r="Contact"/></span><h1><T p={<>Establish<br/>a connection<span className="text-primary">.</span></>} r="Contact"/></h1><div className="contact-layout"><div><h2>Great systems start<br/>with a conversation.</h2><p>Projects, internships, collaborations, or just a hello.<br/>Mysuru, Karnataka, India.</p><a className="contact-email" href={`mailto:${identity.email}`}>{identity.email} <ArrowUpRight size={18}/></a><SocialLinks/><Button asChild variant="outline" className="mt-8"><Link to="/resume">Résumé</Link></Button></div><form onSubmit={e => { e.preventDefault(); const values = new FormData(e.currentTarget); window.location.href = contactMailto(String(values.get('name') ?? ''), String(values.get('email') ?? ''), String(values.get('message') ?? '')) }}><label>Your name<input required name="name" placeholder="Your name"/></label><label>Email address<input required type="email" name="email" placeholder="you@example.com"/></label><label>Transmission<textarea required name="message" placeholder="What shall we build?" rows={4}/></label><Button type="submit" size="lg"><Mail/> Open email draft <ArrowUpRight/></Button></form></div></div>
}
