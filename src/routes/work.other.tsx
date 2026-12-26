import { createFileRoute, redirect } from '@tanstack/react-router'
// The separate "Other projects" page was merged into /work; keep the old address working.
export const Route = createFileRoute('/work/other')({ beforeLoad: () => { throw redirect({ to: '/work', statusCode: 301 }) } })
