import { createFileRoute } from '@tanstack/react-router'
import { WorkPage } from '@/components/portfolio'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/work/')({head:()=>pageMeta('Field Deployments','Projects by Akshay S Bharadwaj, each labelled Completed, In Progress or Concept: a defect detection capstone, web apps, ML labs and idea-stage work.'),component:()=> <WorkPage galleryOnly/>})