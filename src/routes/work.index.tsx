import { createFileRoute } from '@tanstack/react-router'
import { WorkPage } from '@/components/portfolio'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/work/')({head:()=>pageMeta('Featured Projects','Featured case studies by Akshay S Bharadwaj: a defect detection capstone, AgriFarm (in progress) and completed builds, each with an honest status label.'),component:()=> <WorkPage galleryOnly/>})