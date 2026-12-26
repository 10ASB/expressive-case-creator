import { createFileRoute } from '@tanstack/react-router'
import { SkillsPage } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/skills')({head:()=>pageMeta('Skills','Akshay’s technical skills grouped by area, each labelled Used in project, Practiced or Learning and linked to the project or repository behind it.'),component:SkillsPage})
