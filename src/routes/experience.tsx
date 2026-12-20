import { createFileRoute } from '@tanstack/react-router'
import { ExperiencePage } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/experience')({head:()=>pageMeta('Experience','Akshay’s completed 4-week offline internship (Internship-I, 21INT58) at Bluemind Solutions Pvt. Ltd., Mysuru, plus campus involvement.'),component:ExperiencePage})
