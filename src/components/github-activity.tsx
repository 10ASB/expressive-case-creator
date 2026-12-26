import { useQuery } from '@tanstack/react-query'
import { Github, ArrowUpRight, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getGithubActivity } from '@/lib/github.functions'
import { identity } from '@/lib/identity'

/** Public GitHub numbers and a 12-week history of public events; nothing private is read. */
export function GithubActivity() {
  const { data, isPending, isError, refetch } = useQuery({ queryKey: ['github', '10ASB'], queryFn: () => getGithubActivity(), staleTime: 300000, retry: false })
  const weeks = Array.from({ length: 12 }, (_, i) => 11 - i)
  const now = Date.now()
  const perWeek = weeks.map(w => data?.ok ? data.events.filter(e => Math.floor((now - Date.parse(e.date)) / 6048e5) === w).length : 0)
  const max = Math.max(1, ...perWeek)
  return <section className="github-tool" aria-label="GitHub activity"><div className="tool-title"><span><Github size={17} aria-hidden="true"/> GITHUB / 10ASB</span><Button variant="ghost" size="icon-sm" aria-label="Refresh GitHub activity" title="Refresh GitHub activity" disabled={isPending} onClick={() => void refetch()}><RefreshCw size={14}/></Button></div>
    {isPending ? <p className="telemetry-message">Loading public GitHub activity…</p> : isError || !data?.ok ? <p className="telemetry-message">{data && !data.ok ? data.message : 'GitHub activity is temporarily unavailable.'}</p> : <>
      <div className="github-stats"><div><strong>{data.repos}</strong><span>PUBLIC REPOS</span></div><div><strong>{data.stars}</strong><span>STARS</span></div><div><strong>{data.followers}</strong><span>FOLLOWERS</span></div></div>
      <div className="gh-history"><h3>Public activity, last 12 weeks</h3><div className="gh-bars" role="img" aria-label={`Public GitHub events per week over the last 12 weeks, oldest first: ${perWeek.join(', ')}`}>{perWeek.map((n, i) => <i key={i} style={{ height: `${8 + (n / max) * 92}%` }} className={n ? 'on' : ''}/>)}</div><p>From the {data.events.length} most recent public events GitHub exposes; the full contribution calendar is on his profile.</p></div>
      <div className="github-events"><h3>Recently updated repositories</h3>{data.recent.map(r => <a href={r.url} target="_blank" rel="noopener noreferrer" key={r.name}><span><b>{r.name}</b><small>{r.language || 'No language detected'}</small></span><time dateTime={r.pushed}>{r.pushed.slice(0, 10)}</time><span className="sr-only"> (opens in a new tab)</span></a>)}</div></>}
    <a href={identity.github} target="_blank" rel="noopener noreferrer" className="tool-bottom">View GitHub profile <ArrowUpRight size={14} aria-hidden="true"/></a></section>
}
