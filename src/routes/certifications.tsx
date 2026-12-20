import { createFileRoute } from '@tanstack/react-router'
import { CertificationsSection } from '@/components/sections'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/certifications')({head:()=>pageMeta('Certifications','Akshay’s certificates: two IBM SkillsBuild credentials with verification links, and the BE10X AI Tools & Claude Workshop.'),component:()=> <CertificationsSection page/>})
