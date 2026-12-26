import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/components/portfolio'
import { pageMeta } from '@/lib/page-meta'
export const Route = createFileRoute('/')({ head: () => pageMeta('AI & ML Engineering Student | Machine Learning Developer', 'Portfolio of Akshay S Bharadwaj, an AI & ML student at MUSE, University of Mysore: glass bottle defect detection, AgriFarm, a 20-day internship collection, and more.', 'profile'), component: HomePage })
