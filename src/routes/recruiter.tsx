import { createFileRoute } from '@tanstack/react-router'
import { RecruiterPage } from '@/components/recruiter'
import { pageMeta } from '@/lib/page-meta'
import recruiterCss from '../recruiter.css?url'

export const Route = createFileRoute('/recruiter')({
  head: () => ({ ...pageMeta('Recruiter view', 'A clean, printable summary of Akshay S Bharadwaj: AI & ML projects with evidence, Machine Learning Intern experience, skills, certificates and contact.'), links: [{ rel: 'stylesheet', href: recruiterCss }] }),
  component: RecruiterPage,
})
