import { createFileRoute } from '@tanstack/react-router'
import { ResumePage } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route = createFileRoute('/resume')({
  validateSearch: (search: Record<string, unknown>): { print?: number } => (search['print'] === 1 || search['print'] === '1' ? { print: 1 } : {}),
  head: () => pageMeta('Résumé', 'Akshay’s résumé: education, Machine Learning Intern experience, projects, skills and certifications. Preview it here or save it as a PDF.'),
  component: ResumeRoute,
})
function ResumeRoute() { const { print } = Route.useSearch(); return <ResumePage print={print === 1}/> }
