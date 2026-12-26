import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { useRouterState } from '@tanstack/react-router'

export type Mode = 'protocol' | 'recruiter'
export const MODE_KEY = 'asb-mode'
export const parseMode = (value: unknown): Mode | null => (value === 'recruiter' || value === 'protocol' ? value : null)
/** The link's ?mode= wins, then the visitor's saved choice, then Protocol. */
export function resolveMode(search: string, stored: string | null): Mode {
  return parseMode(new URLSearchParams(search).get('mode')) ?? parseMode(stored) ?? 'protocol'
}
/** Runs before first paint so the right mode (and the one-time intro) never flashes. */
export const modeBootScript = `(function(){try{var d=document.documentElement,q=new URLSearchParams(location.search).get('mode'),ok=function(v){return v==='recruiter'||v==='protocol'},s=null;try{s=localStorage.getItem('${MODE_KEY}')}catch(e){}var m=ok(q)?q:ok(s)?s:'protocol';d.setAttribute('data-mode',m);try{if(ok(q))localStorage.setItem('${MODE_KEY}',m)}catch(e){}var seen='1';try{seen=sessionStorage.getItem('asb-intro');sessionStorage.setItem('asb-intro','1')}catch(e){}if(m==='protocol'&&!seen&&location.pathname==='/'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.setAttribute('data-intro','1')}catch(e){}})()`

const ModeContext = createContext<{ mode: Mode; ready: boolean; setMode: (mode: Mode) => void }>({ mode: 'protocol', ready: false, setMode: () => {} })
export const useMode = () => useContext(ModeContext)

function syncUrl(mode: Mode) {
  const url = new URL(window.location.href)
  const current = url.searchParams.get('mode')
  if (mode === 'recruiter' ? current === 'recruiter' : current === null) return
  if (mode === 'recruiter') url.searchParams.set('mode', 'recruiter')
  else url.searchParams.delete('mode')
  window.history.replaceState(window.history.state, '', url)
}

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setState] = useState<Mode>('protocol')
  const [ready, setReady] = useState(false)
  const href = useRouterState({ select: s => s.location.href })
  useEffect(() => { setState(parseMode(document.documentElement.getAttribute('data-mode')) ?? 'protocol'); setReady(true) }, [])
  // Keep ?mode=recruiter on every page while Recruiter mode is on, so any page can be shared.
  useEffect(() => { if (ready) syncUrl(mode) }, [mode, ready, href])
  const setMode = useCallback((next: Mode) => {
    document.documentElement.setAttribute('data-mode', next)
    document.documentElement.removeAttribute('data-intro')
    try { localStorage.setItem(MODE_KEY, next) } catch { /* The switch still works for this page view. */ }
    setState(next)
  }, [])
  return <ModeContext.Provider value={{ mode, ready, setMode }}>{children}</ModeContext.Provider>
}

export function ModeSwitch() {
  const { mode, setMode } = useMode()
  return <div className="mode-switch" role="group" aria-label="Site mode">
    <button type="button" data-m="protocol" aria-pressed={mode === 'protocol'} title="Marvel-themed Protocol ASB-10 view" onClick={() => setMode('protocol')}>Protocol</button>
    <button type="button" data-m="recruiter" aria-pressed={mode === 'recruiter'} title="Clean, minimal view for recruiters" onClick={() => setMode('recruiter')}>Recruiter</button>
  </div>
}

/** Shows `p` in Protocol mode and `r` in Recruiter mode; CSS picks one, so nothing flashes. */
export function T({ p, r }: { p: ReactNode; r: ReactNode }) {
  return <><span className="only-p">{p}</span><span className="only-r">{r}</span></>
}
