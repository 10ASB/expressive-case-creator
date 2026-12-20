import { createFileRoute } from '@tanstack/react-router'
import { SkillsPage } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/skills')({head:()=>pageMeta('Skills','Akshay’s skills, each labelled Used in project, Practiced or Learning, with the project or coursework behind it.'),component:SkillsPage})
