import { createFileRoute } from '@tanstack/react-router'
import { AboutPage } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route = createFileRoute('/about')({ head: () => pageMeta('About', 'Meet Akshay, an AI & ML student at MUSE, University of Mysore, currently in his 5th semester: education timeline, interests and links.', 'profile'), component: AboutPage })
