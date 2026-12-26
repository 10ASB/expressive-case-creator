import { createFileRoute } from '@tanstack/react-router'
import { CaseStudy } from '@/components/portfolio'
import { portfolioProjects } from '@/lib/projects'
import { pageMeta } from '@/lib/page-meta'
export const Route = createFileRoute('/work/$slug')({ head: ({ params }) => { const project = portfolioProjects.find(p => p.slug === params.slug); return pageMeta(`${project?.name ?? 'Project'} — Case study`, project?.tagline ?? 'Explore Akshay’s projects.', 'article') }, component: ProjectPage })
function ProjectPage() { const { slug } = Route.useParams(); return <CaseStudy key={slug} slug={slug}/> }
