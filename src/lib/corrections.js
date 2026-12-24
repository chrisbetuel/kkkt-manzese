import { sacraments, services } from '../data/site.js'

// Marekebisho ya taarifa za zamani zilizobaki kwenye database ya admin.
// Hubadilisha thamani za zamani zinazojulikana TU: ofisi ikisahihisha kwenye /admin, taarifa ya admin hutumika.
// Faili hili linaweza kufutwa baada ya database kusafishwa (tazama docs/BACKEND-UONGOZI.md).

/** Majina rasmi ya vyombo na nafasi za usharika. */
export const fixTerms = (s) =>
  typeof s === 'string'
    ? s
        .replace(/halmashauri ya usharika/gi, 'Baraza la Wazee')
        .replace(/parishueka/gi, 'Parish Worker')
        .replace(/katekesi(si)?\s*\/\s*shule ya jumapili/gi, 'Shule ya Jumapili')
    : s

// ---- sehemu zilizoondolewa ----
const REMOVED_PATHS = ['/ushuhuda', '/mahubiri/pakia', '/ubatizo']
export const withoutRemoved = (options) => options.filter((o) => !REMOVED_PATHS.includes(o.to))

// ---- ibada na sakramenti ----
export const currentSacraments = (list) =>
  list.some((x) => ['Ndoa', 'Mazishi'].includes(x.title)) ? sacraments : list

const MIDWEEK = services.find((x) => x.name === 'Ibada ya Katikati ya Wiki')
export const serviceTime = (x) => (x.name === MIDWEEK.name && x.time_label === '18:30am' ? MIDWEEK.time : x.time_label)

/**
 * "Masifa ya jioni" ni ibada ile ile ya katikati ya wiki: tukio hilo huonyeshwa kwa jina na muda wa ibada hiyo.
 * Hupokea tukio la /content (time_label) au la /events (timeLabel).
 */
export function currentEvent(e) {
  if (!e || !/^\s*masifa ya jioni\s*$/i.test(e.title || '')) return e
  const out = { ...e, title: MIDWEEK.name }
  for (const k of ['time_label', 'timeLabel']) if (out[k] === '18:30am') out[k] = MIDWEEK.time
  for (const k of ['date_label', 'dateLabel']) if (out[k] === 'daily') out[k] = 'Kila siku'
  if (/^kila siku$/i.test(out.tag || '')) out.tag = 'Ibada'
  if (/\[JAZA/i.test(out.description || '')) out.description = MIDWEEK.note
  return out
}

// ---- huduma (idara) ----
// [ratiba ya zamani kwenye database, ratiba mpya]
const MEETS = {
  'kwaya-kuu': ['Mazoezi: Ijumaa & Jumapili', 'Mazoezi: Jumatatu, Jumatano na Ijumaa · Saa 10:00 jioni'],
  wanawake: ['Alhamisi & Jumapili', 'Mazoezi: Jumanne, Alhamisi na Jumamosi'],
  vijana: ['Kila Jumamosi jioni', 'Mazoezi ya kwaya: Jumatatu, Alhamisi na Jumamosi · Saa 1:30 usiku'],
  uinjilisti: ['Jumanne jioni', 'Jumanne, Ijumaa na Jumamosi · Saa 1:30 usiku'],
}
export const REMOVED_MINISTRIES = ['diakonia', 'wanaume']

/** Majina ya umoja huonyeshwa bila vifupisho (UWAKKKT, UWAMKKKT, UKVKKKT). */
export const ministryName = (s) =>
  typeof s === 'string' ? s.replace(/\s*\(\s*(UWAKKKT|UWAMKKKT|UKVKKKT)\s*\)/gi, '') : s

export const currentMinistry = (m) => {
  if (!m) return m
  const [old, now] = MEETS[m.slug] || []
  return { ...m, name: ministryName(m.name), meets: now && m.meets === old ? now : m.meets }
}
export const currentMinistries = (list) =>
  (list || []).filter((m) => !REMOVED_MINISTRIES.includes(m.slug)).map(currentMinistry)

// ---- uongozi ----
const OLD_NAMES = ['rose machui', 'neema', 'judith']
const OLD_ROLES = { Mwinjilist: 'Mwinjilisti', 'Mweka Hazina': 'Mtunza Hazina' }

const key = (s) => String(s || '').trim().toLowerCase()
const isBlank = (name) => /\[JAZA/i.test(name || '') || !/\p{L}/u.test(name || '')
const isOutdated = (p) => isBlank(p.name) || OLD_NAMES.includes(key(p.name))
const fixRole = (role) => fixTerms(OLD_ROLES[String(role || '').trim()] || String(role || '').trim())

export const currentPastorName = (name, office) => (OLD_NAMES.includes(key(name)) ? office[0].name : name)

/**
 * Orodha ya viongozi kutoka admin. Rekodi za zamani au zisizo na jina hubadilishwa na orodha rasmi (`official`),
 * zikibaki na picha na mawasiliano ya mtu huyo. Admin ikiwa safi, orodha na mpangilio wake hutumika kama ulivyo.
 */
export function currentLeaders(list, official) {
  const rows = (list || []).map((p) => ({ ...p, role: fixRole(p.role) }))
  if (!rows.length) return official
  if (!rows.some(isOutdated)) return rows
  const sameRole = (a, b) => key(a.role).startsWith(key(b.role))
  const used = new Set()
  return [
    ...official.map((o) => {
      const row = rows.find((p) => !used.has(p) && sameRole(p, o))
      used.add(row)
      if (!row || isBlank(row.name)) return o
      return isOutdated(row) ? { ...row, ...o } : row
    }),
    ...rows.filter((p) => !isOutdated(p) && !used.has(p)),
  ]
}
