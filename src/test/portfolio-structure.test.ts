import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { QueryClient } from '@tanstack/react-query'
import { createRouter, rootRouteId } from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'
import { routeTree } from '@/routeTree.gen'
import { buildJarvisPrompt } from '@/lib/jarvis-prompt'
import { dossier, resume, skills } from '@/lib/dossier'
import { identity } from '@/lib/identity'
import { featuredSlugs, isConceptArt, isFeatured, portfolioProjects, screenshotSlots, visualLabel, NO_LINK, NOT_PROVIDED } from '@/lib/projects'
import { navItems } from '@/components/portfolio'

const project = (slug: string) => portfolioProjects.find(p => p.slug === slug)!
function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return name === 'test' ? [] : sourceFiles(path)
    return /\.(ts|tsx|css)$/.test(name) ? [path] : []
  })
}

describe('navigation', () => {
  it('offers the ten recruiter-facing sections, each matching a real route', () => {
    expect(navItems.map(n => n.label)).toEqual(['Home', 'About Me', 'Skills', 'Experience', 'Featured Projects', 'Other Projects', 'Certifications', 'Résumé', 'J.A.R.V.I.S.', 'Contact'])
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } })
    for (const item of navItems) expect(router.matchRoutes(item.to).at(-1)?.routeId, item.to).not.toBe(rootRouteId)
    expect(router.matchRoutes('/work/other').at(-1)?.routeId).toBe('/work/other')
    // The Recruiter view is its own route, not a mode of the Protocol pages.
    expect(router.matchRoutes('/recruiter').at(-1)?.routeId).toBe('/recruiter')
    expect(navItems.some(n => (n.to as string) === '/recruiter')).toBe(false)
    for (const p of portfolioProjects) expect(router.matchRoutes(`/work/${p.slug}`).at(-1)?.routeId).toBe('/work/$slug')
    expect(portfolioProjects.some(p => p.slug === 'other')).toBe(false)
  })
})

describe('project credibility', () => {
  it('leads the featured projects with the capstone, then AgriFarm', () => {
    expect([...featuredSlugs]).toEqual(['defect-detection-capstone', 'agrifarm', 'delivery-delay-prediction', 'internship-20-day-collection', 'synapses-tech-club-website'])
    for (const slug of featuredSlugs) expect(isFeatured(project(slug))).toBe(true)
    expect(isFeatured(project('ittige'))).toBe(false)
  })
  it('links only exact, known repository and demo URLs', () => {
    const known = new Set([
      'https://github.com/10ASB/delay-calculator', 'https://github.com/10ASB/AI-CHAT-BOT', 'https://github.com/10ASB/Mysore-City-Bus-Info',
      'https://github.com/10ASB/speak-easy-global', 'https://github.com/10ASB/mini-project-1-build-polish-present',
      'https://github.com/10ASB/boosting-hyperparameter-tuning', 'https://github.com/10ASB/unsupervised-learning-dimensionality-reduction', 'https://github.com/10ASB/C-lang',
      'https://github.com/10ASB/day18-capstone-build', 'https://github.com/10ASB/intern-akshay-aiml',
    ])
    const repos = portfolioProjects.flatMap(p => p.githubUrl ? [p.githubUrl] : [])
    expect(new Set(repos)).toEqual(known)
    expect(portfolioProjects.flatMap(p => p.liveUrl ? [p.liveUrl] : [])).toEqual(['https://delayclac.netlify.app/'])
    for (const slug of ['agrifarm', 'quiz-building-application', 'synapses-tech-club-website', 'synapses-connect', 'casal-designer', 'ittige']) {
      expect(project(slug).githubUrl).toBeUndefined()
      expect(project(slug).liveUrl).toBeUndefined()
    }
    expect(identity.github).toBe('https://github.com/10ASB')
    expect(identity.linkedin).toBe('https://www.linkedin.com/in/akshay-s-bharadwaj-71979b311/')
    expect(NO_LINK).toBe('Not available yet')
    expect(NOT_PROVIDED).toBe('Details to be added')
  })
  it('never invents contributions or challenges', () => {
    for (const p of portfolioProjects) expect(p.challenges).toBeUndefined()
    expect(portfolioProjects.filter(p => p.contribution).map(p => p.slug)).toEqual(['ittige'])
  })
  it('labels illustrations as concept artwork and never as screenshots', () => {
    for (const slug of ['agrifarm', 'quiz-building-application', 'mysore-city-bus', 'ittige', 'casal-designer']) {
      expect(isConceptArt(project(slug))).toBe(true)
      expect(visualLabel(project(slug))).toMatch(/placeholder artwork, not a screenshot/)
    }
    expect(visualLabel(project('delay-calculator'))).toBe('Screenshot of the live tool')
    expect(visualLabel(project('ai-chat-bot'))).toContain('not of the app')
    expect(screenshotSlots(project('quiz-building-application'))).toEqual([{ title: 'Project screenshots', note: 'Screenshots not supplied yet' }])
  })
})

describe('Delivery Defect Detection Capstone case study', () => {
  const d = project('defect-detection-capstone').details!
  it('shows the verified workflow, split and metrics with unambiguous labels', () => {
    expect(d.split).toEqual([{ label: 'Train', count: 204 }, { label: 'Validation', count: 44 }, { label: 'Test', count: 44 }])
    expect(d.metrics).toEqual([
      { label: 'Reported test accuracy', value: '1.0', scope: 'On the 44-image test set' },
      { label: 'Reported anomaly recall', value: '1.0', scope: 'On the 44-image test set' },
    ])
    const flow = JSON.stringify(d.workflow)
    for (const fact of ['MVTec bottle', 'ResNet18 with a modified final layer', '10 epochs', '1e-4']) expect(flow).toContain(fact)
  })
  it('carries the small-test-set caveat and honest artifact placeholders', () => {
    expect(d.caveat).toContain('small 44-image test set')
    expect(d.caveat).toContain('not a guarantee of real-world performance')
    expect(d.slots).toEqual([{ title: 'Confusion matrix', note: 'Artifact not supplied yet' }, { title: 'Prediction gallery', note: 'Artifact not supplied yet' }])
    expect(JSON.stringify({ ...d, benchmark: undefined })).not.toMatch(/leak|precision|f1|PyTorch|production/i)
    expect(d.benchmark!.caveat).toContain('No pixel-level localization metric was evaluated')
  })
})

describe('AgriFarm case study', () => {
  const p = project('agrifarm')
  it('uses only the verified stack, roles and in-scope modules', () => {
    expect(p.stack).toEqual(['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript'])
    expect(p.details!.roles).toEqual([{ name: 'Admin', access: 'Can view all records.' }, { name: 'Farmer', access: 'Sees only their own records.' }])
    expect(p.details!.modules).toEqual(['Pesticides', 'Crop market prices', 'Land survey', 'Weather (live + manual)', 'Tools list', 'Labour records'])
  })
  it('stays In Progress — not deployed, with placeholder screens only', () => {
    expect(p.status).toBe('In Progress')
    expect(p.details!.statusNote).toContain('In Progress — not deployed')
    expect(p.details!.modulesNote).toContain('None of these is confirmed as working')
    expect(p.details!.slots!.map(s => s.title)).toEqual(['Admin dashboard', 'Farmer dashboard', 'MySQL schema / ERD', 'Module screenshots'])
    for (const s of p.details!.slots!) expect(s.note).toBe('Preview / screenshot not supplied')
    expect(JSON.stringify(p)).not.toMatch(/\b(live at|launched|users rely|in production)\b/i)
  })
})

describe('profile, skills, certifications and résumé', () => {
  it('uses only honest skill levels, each with evidence, and no ratings', () => {
    for (const s of skills) {
      expect(['Used in project', 'Practiced', 'Learning']).toContain(s.level)
      expect(s.evidence.length).toBeGreaterThan(0)
      if (s.slug) expect(portfolioProjects.some(p => p.slug === s.slug), s.slug).toBe(true)
      if (s.url) expect(s.url, s.name).toMatch(/^https:\/\/github\.com\/10ASB(\/[A-Za-z0-9_.-]+)?$/)
      if (s.level !== 'Learning') expect(s.slug ?? s.url, s.name).toBeDefined()
    }
    expect(JSON.stringify(skills)).not.toMatch(/%|expert|advanced|proficien|power/i)
  })
  it('represents IBM SkillsBuild as exactly two certificates with real links', () => {
    const ibm = dossier.achievements.filter(a => a.issuer === 'IBM SkillsBuild')
    expect(ibm).toHaveLength(2)
    for (const a of ibm) expect(a.verifyUrl).toMatch(/^https:\/\/www\.credly\.com\/badges\/[0-9a-f-]{36}$/)
  })
  it('does not link the stale résumé PDF anywhere', () => {
    expect(resume.available).toBe(false)
    expect(resume.status).toBe('Updated PDF coming soon')
    for (const file of sourceFiles('src')) expect(readFileSync(file, 'utf8'), file).not.toMatch(/resume\.pdf\.asset|resumeUrl/)
  })
  it('keeps the profile as a 5th-semester AI & ML student at MUSE', () => {
    expect(dossier.title).toContain('5th semester')
    expect(dossier.summary).toContain('MUSE, University of Mysore')
  })
  it('contains only 4-week internship wording across the app source', () => {
    for (const file of sourceFiles('src')) {
      const text = readFileSync(file, 'utf8')
      expect(text, file).not.toMatch(/(?:\b3|three)[- ]months?|Bluemind Solution\b(?!s)/i)
      expect(text, file).not.toMatch(/9148675400/)
    }
    expect(dossier.experience.code).toBe('Internship-I (21INT58)')
  })
})

describe('J.A.R.V.I.S. grounding', () => {
  const prompt = buildJarvisPrompt()
  it('forbids guessing and tells it to say data is not available yet', () => {
    expect(prompt).toContain('Do not guess or invent dates, repository links, demos, project functionality, certificates, metrics, skill levels, employment titles, or personal facts')
    expect(prompt).toContain('say plainly that it is not available yet')
  })
  it('only shares links that exist in the dossier', () => {
    expect(prompt).toContain('only share a URL that appears character-for-character in the dossier')
    expect(prompt).toContain('Never construct, shorten or guess a URL')
    expect(prompt).toContain('say its repository is not available yet')
    const urls = [...new Set(prompt.match(/https?:\/\/[^\s"'\\)]+/g) ?? [])]
    const allowed = [identity.linkedin, identity.github, identity.instagram, ...portfolioProjects.flatMap(p => [p.githubUrl, p.liveUrl, ...(p.repos ?? []).map(r => r.url), ...(p.details?.days ?? []).flatMap(w => w.items.map(i => i.url))]), ...dossier.experience.weeks.flatMap(w => w.repos.map(r => r.url)), ...skills.map(s => s.url), ...dossier.achievements.map(a => 'verifyUrl' in a ? a.verifyUrl : undefined)].filter(Boolean)
    for (const url of urls) expect(allowed, url).toContain(url)
  })
  it('quotes skills with their honest levels', () => {
    expect(prompt).toContain("'Used in project', 'Practiced' or 'Learning'")
    expect(prompt).toContain('never give percentages, star ratings, years of experience')
    expect(prompt).toContain('"level":"Learning"')
  })
  it('states the 4-week internship, the two IBM certificates and the capstone caveat', () => {
    expect(prompt).toContain('it was 4 weeks, offline, at Bluemind Solutions Pvt. Ltd., Mysuru (Internship-I, 21INT58), status Completed, role Machine Learning Intern, 3–28 August 2026')
    expect(prompt).toContain('2 IBM SkillsBuild certificates')
    expect(prompt).toContain('reported on a small 44-image test set and are not a guarantee of real-world performance')
    expect(prompt).toContain('confusion matrix and prediction images have not been supplied yet')
    expect(prompt).toContain('83 original MVTec AD glass bottle test images')
    expect(prompt).toContain('1.00 on this run only')
    expect(prompt).toContain('never claim defect localization')
  })
  it('describes AgriFarm as in progress and not deployed, with planned modules', () => {
    expect(prompt).toContain('AgriFarm: status is In Progress — not deployed')
    expect(prompt).toContain('pesticides, crop market prices, land survey, weather (live + manual), tools list and labour records')
    expect(prompt).toContain('never as working or finished')
  })
  it('does not hand out a résumé link', () => {
    expect(prompt).toContain('do not share a résumé link')
    expect(prompt).not.toMatch(/Resume\.pdf/i)
  })
})
