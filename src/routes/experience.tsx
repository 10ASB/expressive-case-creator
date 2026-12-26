import { createFileRoute } from '@tanstack/react-router'
import { ExperiencePage } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/experience')({head:()=>pageMeta('Experience','Machine Learning Intern at Bluemind Solutions Pvt. Ltd., Mysuru (3–28 August 2026, 4-week offline internship) with a week-by-week timeline, plus campus involvement.'),component:ExperiencePage})
