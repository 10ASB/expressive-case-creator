/** Akshay's birthday: October 9 (month index 9).
 *  Preview override: load the page with ?birthday=1 or ?preview=birthday to force
 *  the Gold & Crimson mode on any date (no parameter = real calendar date). */
export function isBirthday(date: Date = new Date()): boolean {
  if (typeof window !== 'undefined' && !!window.location?.search) {
    try {
      const params = new URLSearchParams(window.location.search)
      if (params.get('birthday') === '1' || params.get('preview') === 'birthday') return true
    } catch {
      // Ignore malformed URLs and fall back to the calendar date.
    }
  }
  return date.getMonth() === 9 && date.getDate() === 9
}
/** Birthday check on the India calendar date, used server-side for J.A.R.V.I.S. */
export function isBirthdayInIndia(date: Date = new Date()): boolean {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', month: 'numeric', day: 'numeric' }).formatToParts(date)
  return Number(parts.find(p => p.type === 'month')?.value) === 10 && Number(parts.find(p => p.type === 'day')?.value) === 9
}
export const birthdayPalette = { core: '#FFD700', accent: '#ED1D24', boost: 1.8 }
/** Non-birthday readout; also the server-rendered first paint, so it never reads the URL. */
export const standardTelemetry = { label: 'ARC REACTOR / MARK ASB', status: 'CORE STABLE', detail: 'AI · ML · VISION', birthday: false }
export function reactorTelemetry(date: Date = new Date()) {
  return isBirthday(date)
    ? { label: 'ARC REACTOR / MARK ASB', status: 'PROTOCOL: ASB-10 ENGAGED', detail: 'OVERCHARGE: 200% (OCTOBER 09 BIRTHDAY)', birthday: true }
    : standardTelemetry
}
