import { createFileRoute } from '@tanstack/react-router'
import { ContactPage } from '@/components/portfolio'
import { pageMeta } from '@/lib/page-meta'
export const Route = createFileRoute('/contact')({ head: () => pageMeta('Contact', 'Contact Akshay in Mysuru about internships, AI projects and collaborations. Connect by email, GitHub or LinkedIn.'), component: ContactPage })
