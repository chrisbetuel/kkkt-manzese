import { verses } from '../data/nenoLaLeo.js'

// Siku hubadilika saa sita usiku kwa saa za Tanzania, kwa hiyo kila mtu duniani huona andiko lilelile.
const TZ = 'Africa/Dar_es_Salaam'

/** Tarehe ya leo nchini Tanzania: "2026-12-24". */
export const todayInTanzania = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)

/** Tarehe halali isiyozidi leo; vinginevyo leo. */
export function validDate(date, today = todayInTanzania()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || date > today) return today
  const d = new Date(`${date}T12:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date ? date : today
}

/** Andiko la tarehe husika. Hutegemea tarehe pekee: refresh au kifaa kingine hakibadilishi andiko. */
export function verseFor(date) {
  const [verseReference, verseText, reflection] = verses[date.slice(5)]
  return { date, verseReference, verseText, reflection }
}
