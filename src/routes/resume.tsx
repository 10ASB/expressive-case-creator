import { createFileRoute } from '@tanstack/react-router'
import { ResumePage } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/resume')({head:()=>pageMeta('Résumé','Akshay’s résumé at a glance: education, internship experience, certifications and projects. An updated PDF is coming soon.'),component:ResumePage})
