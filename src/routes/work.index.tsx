import { createFileRoute } from '@tanstack/react-router'
import { ProjectsPage } from '@/components/portfolio'
import { pageMeta } from '@/lib/page-meta'
export const Route = createFileRoute('/work/')({
  validateSearch: (search: Record<string, unknown>): { status?: string } => (typeof search['status'] === 'string' ? { status: search['status'] } : {}),
  head: () => pageMeta('Projects', 'All projects by Akshay S Bharadwaj, featured first: glass bottle defect detection, AgriFarm, delivery delay prediction and a 20-day AI/ML internship collection, each with an honest status.'),
  component: WorkIndex,
})
function WorkIndex() { const { status } = Route.useSearch(); return status ? <ProjectsPage status={status}/> : <ProjectsPage/> }
