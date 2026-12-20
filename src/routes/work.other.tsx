import { createFileRoute } from '@tanstack/react-router'
import { WorkPage } from '@/components/portfolio'
import { pageMeta } from '@/lib/page-meta'
export const Route=createFileRoute('/work/other')({head:()=>pageMeta('Other Projects','In-progress work, labs, coursework and concepts by Akshay S Bharadwaj, each labelled with an honest status.'),component:()=> <WorkPage galleryOnly view="other"/>})
