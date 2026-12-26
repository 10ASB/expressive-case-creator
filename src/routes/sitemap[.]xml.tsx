import { createFileRoute } from '@tanstack/react-router'
import { portfolioProjects } from '@/lib/projects'

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin
        const paths = ['/', '/about', '/skills', '/work', '/work/other', '/experience', '/certifications', '/resume', '/assistant', '/contact', '/recruiter', ...portfolioProjects.map(p => `/work/${p.slug}`)]
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(p => `  <url><loc>${origin}${p}</loc></url>`).join('\n')}
</urlset>`
        return new Response(xml, { headers: { 'Content-Type': 'application/xml' } })
      },
    },
  },
})
