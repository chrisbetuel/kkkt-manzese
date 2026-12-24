import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Section, SectionTitle } from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'
import { homeLinks } from '../data/nav.js'
import { useSite } from '../content.jsx'
import { CHURCH_PHOTOS as HERO_SLIDES, fallbackPhotos, photo } from '../lib/photos.js'
import { LiveAndWord, Welcome, MinistriesStrip, CareAndVisit, FindUs } from '../components/HomeSections.jsx'
import { useMeta } from '../lib/prefs.jsx'

const WRAP = 'container-x'

// picha za hero hubadilika taratibu
const SLIDE_MS = 7000

/** Picha zinazopishana kwa kufifia. Kila picha hupakiwa muda mfupi kabla ya kuonyeshwa. */
function HeroSlides() {
  const [i, setI] = useState(0)
  const [loaded, setLoaded] = useState(1) // idadi ya picha zilizoruhusiwa kupakiwa
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    // picha inayofuata iwe tayari kabla ya zamu yake
    const t = setTimeout(() => setLoaded((n) => Math.max(n, Math.min(i + 2, HERO_SLIDES.length))), 2500)
    return () => clearTimeout(t)
  }, [i])

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => !document.hidden && setI((n) => (n + 1) % HERO_SLIDES.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [playing, i])

  const show = (n) => {
    setLoaded((x) => Math.max(x, n + 1))
    setI(n)
  }

  return (
    <>
      <div aria-hidden className="absolute inset-0 -z-20 overflow-hidden">
        {HERO_SLIDES.slice(0, loaded).map((name, n) => (
          <img
            key={name}
            src={photo(name)}
            srcSet={`${photo(name, true)} 800w, ${photo(name)} 1600w`}
            sizes="(min-width: 1024px) 70vw, 100vw"
            alt=""
            decoding="async"
            className={`absolute inset-y-0 right-0 h-full w-full object-cover object-[50%_25%] transition-opacity duration-[1600ms] ease-in-out lg:w-[72%] ${
              n === i ? 'opacity-100 motion-safe:animate-kenburns' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1">
        {HERO_SLIDES.map((name, n) => (
          <button key={name} type="button" onClick={() => show(n)} aria-label={`Picha ${n + 1}`} aria-current={n === i} className="group flex h-8 items-center px-1">
            <span className={`block h-1.5 rounded-full transition-all duration-500 ${n === i ? 'w-7 bg-gold-400' : 'w-2 bg-white/50 group-hover:bg-white'}`} />
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Simamisha picha' : 'Endesha picha'}
          className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/25"
        >
          {playing ? (
            <span className="flex gap-[3px]"><span className="h-2.5 w-[3px] rounded bg-current" /><span className="h-2.5 w-[3px] rounded bg-current" /></span>
          ) : (
            <Icon name="play" className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </>
  )
}

// kadi ndefu za picha (kama "Daily Challenges / Group Saving")
const FEATURES = [
  { to: '/maombi', title: 'Maombi', icon: 'hands', image: photo('mchungaji-madhabahu', true) },
  { to: '/neno-la-leo', title: 'Neno la Leo', icon: 'book', image: photo('mahubiri-mimbari', true) },
  { to: '/matukio', title: 'Matukio', icon: 'calendar', image: photo('ubatizo-familia', true) },
]

const MONTHS = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ago', 'Sep', 'Okt', 'Nov', 'Des']
// viambishi vya majina ya miezi: Kiswahili kisha Kiingereza
const MONTH_PREFIX = [
  ['jan'], ['feb'], ['mac', 'mar'], ['apr'], ['mei', 'may'], ['jun'],
  ['jul'], ['ago', 'aug'], ['sep'], ['okt', 'oct'], ['nov'], ['des', 'dec'],
]

/** Tarehe ya tukio (maandishi huru) -> { day, mon } kwa kisanduku cha tarehe, au null. */
function dateBox(label = '') {
  const s = String(label).toLowerCase()
  let m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (m) return { day: +m[3], mon: MONTHS[+m[2] - 1] }
  m = s.match(/\b(\d{1,2})[./-](\d{1,2})(?:[./-]\d{2,4})?\b/)
  if (m && +m[2] >= 1 && +m[2] <= 12) return { day: +m[1], mon: MONTHS[+m[2] - 1] }
  const month = (w) => MONTH_PREFIX.findIndex((p) => p.some((x) => w.startsWith(x)))
  m = s.match(/\b(\d{1,2})\s+([a-z]{3,})/) || s.match(/\b([a-z]{3,})\s+(\d{1,2})\b/)
  if (m) {
    const [d, w] = /\d/.test(m[1]) ? [m[1], m[2]] : [m[2], m[1]]
    const i = month(w)
    if (i >= 0) return { day: +d, mon: MONTHS[i] }
  }
  return null
}

function Chip({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[13px] font-medium text-white">
      <Icon name={icon} className="h-4 w-4 text-gold-300" />
      {children}
    </span>
  )
}

export default function Home() {
  const { church, services, announcements, events, involveOptions } = useSite()
  const sundays = services.filter((s) => s.day === 'Jumapili').slice(0, 2)
  const upcoming = events.slice(0, 4)
  const upcomingPhotos = fallbackPhotos(upcoming)
  const newsPhotos = fallbackPhotos(announcements.slice(0, 3), { offset: 3 })
  const steps = involveOptions.slice(0, 3)
  useMeta('KKKT Manzese | Kanisa la Kiinjili la Kilutheri Tanzania')

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section data-no-reveal className="relative isolate overflow-hidden bg-navy-950 text-white">
        <HeroSlides />
        <div aria-hidden className="hero-shade absolute inset-0 -z-10" />
        <div aria-hidden className="glow glow-gold -left-40 -top-40 -z-10 h-[34rem] w-[34rem]" />
        <div aria-hidden className="glow glow-blue -bottom-52 left-1/3 -z-10 h-[30rem] w-[30rem]" />

        <div className={`relative ${WRAP} pb-20 pt-14 sm:pt-20 lg:pb-24 lg:pt-24`}>
          <div className="stagger-in max-w-xl">
            <p className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300">
              {church.name}
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              <span className="text-white/75">{church.parish}</span>
            </p>

            <h1 className="mt-5 text-[clamp(2.5rem,6.4vw,4.6rem)] font-extrabold leading-[1.03] tracking-[-0.035em] !text-white">
              <span className="line"><span>Karibu Nyumbani</span></span>
              <span className="line"><span>kwa Bwana</span></span>
            </h1>
            <p className="mt-1 font-script text-[clamp(2rem,4.6vw,3rem)] leading-tight text-gold-300">
              Tukue pamoja katika Kristo
            </p>

            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-white/80 sm:text-base">
              {church.tagline}. Jiunge nasi kwenye ibada, ushirika na huduma hapa Manzese, Dar es Salaam.
            </p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Chip icon="pin">Manzese · Dar es Salaam</Chip>
              <Chip icon="clock">Ibada kila Jumapili</Chip>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/ratiba" className="btn-gold">
                Ratiba ya Ibada
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link to="/tazama" className="btn-outline">
                <Icon name="play" className="h-4 w-4 text-gold-300" />
                Tazama Ibada
              </Link>
            </div>
          </div>

          {/* vipande vya kioo vinavyoelea juu ya picha */}
          <div aria-hidden className="glass-dark floaty pointer-events-none absolute right-8 top-20 hidden items-center gap-3 rounded-2xl px-4 py-3 lg:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-ink">
              <Icon name="calendar" className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-[11px] text-white/70">Ibada za Jumapili</span>
              <span className="block text-sm font-bold text-white">
                {sundays[0]?.time || 'Kila Jumapili'}
              </span>
            </span>
          </div>
          {upcoming.length > 0 && (
            <div aria-hidden className="glass-dark floaty pointer-events-none absolute right-[17%] top-[46%] hidden items-center gap-3 rounded-2xl px-4 py-3 lg:flex" style={{ animationDelay: '-4s' }}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-gold-300">
                <Icon name="spark" className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-bold text-white">Matukio {events.length}</span>
                <span className="block text-[11px] text-white/70">Yanayokuja kanisani</span>
              </span>
            </div>
          )}

          {/* upau wa taarifa */}
          <div className="glass-dark animate-fade-up relative mt-10 grid gap-2 rounded-3xl p-2.5 [animation-delay:0.5s] sm:grid-cols-[1fr_1fr_auto] lg:mt-14 lg:max-w-3xl">
            <div className="flex items-center gap-3 rounded-2xl px-4 py-3">
              <Icon name="clock" className="h-5 w-5 shrink-0 text-gold-300" />
              <span className="min-w-0 leading-tight">
                <span className="block text-[13px] font-bold text-white">Ibada za Jumapili</span>
                <span className="block truncate text-[12.5px] text-white/70">
                  {sundays.length ? [...new Set(sundays.map((s) => s.time))].join(' · ') : 'Tazama ratiba'}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl px-4 py-3 sm:border-l sm:border-white/15">
              <Icon name="pin" className="h-5 w-5 shrink-0 text-gold-300" />
              <span className="min-w-0 leading-tight">
                <span className="block text-[13px] font-bold text-white">Mahali</span>
                <span className="block truncate text-[12.5px] text-white/70">Manzese, Dar es Salaam</span>
              </span>
            </div>
            <Link to="/jisajili" className="btn-gold !py-3">
              <Icon name="userPlus" className="h-4 w-4" />
              Jisajili
            </Link>
          </div>
        </div>
      </section>

      <LiveAndWord />

      {/* ---------------- KARIBU + KADI NDEFU ---------------- */}
      <section className="tint-light pb-14 pt-4 sm:pb-20">
        <div className={`${WRAP} grid gap-4 lg:grid-cols-[1.45fr_1fr]`}>
          <div className="glass-gold relative overflow-hidden rounded-3xl p-7 sm:p-10">
            <div aria-hidden className="glow glow-gold -right-16 -top-16 h-72 w-72" />
            <p className="relative flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
              <span className="h-[2px] w-7 rounded-full bg-gold-500" />
              Usajili wa Washirika
            </p>
            <p className="relative mt-4 font-script text-[clamp(2.2rem,5vw,3.2rem)] leading-[1.05] text-ink">
              Karibu katika familia,
              <br />
              <span className="text-gold-600">jisajili leo</span>
            </p>
            <p className="relative mt-4 max-w-md text-[15px] leading-relaxed text-soft">
              Jaza fomu fupi ya usajili ili tukufahamu, tukuhudumie na upate nafasi ya kuhudumu
              katika idara na kwaya.
            </p>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <Link to="/jisajili" className="btn-primary">
                Jisajili Sasa
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link to="/idara" className="btn-navy">
                Idara na Kwaya
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {FEATURES.map((f, i) => (
              <Link
                key={f.to}
                to={f.to}
                className="lift group relative flex min-h-[260px] flex-col items-center justify-between overflow-hidden rounded-3xl border border-white/10 bg-ink py-5 text-white shadow-card sm:min-h-[340px]"
              >
                <img
                  src={f.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/40 to-ink/85" />
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-navy-950/50 text-gold-300">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <span className="relative rotate-180 text-base font-bold tracking-tight [writing-mode:vertical-rl] sm:text-lg">
                  {f.title}
                </span>
                <span className="relative text-[11px] font-semibold tracking-[0.2em] text-white/70">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- MATUKIO ---------------- */}
      {upcoming.length > 0 && (
        <Section tint="cream">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-11">
            <div data-reveal="lines" className="max-w-2xl">
              <p className="mb-3 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-700">
                <span className="h-[2px] w-7 rounded-full bg-gold-500" />
                Matukio
              </p>
              <h2 className="text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.025em] md:text-[2.4rem]">
                Yanayokuja kanisani
              </h2>
            </div>
            <Link to="/matukio" className="inline-flex items-center gap-1.5 text-sm font-bold text-ink hover:text-gold-700">
              Matukio yote
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((e, idx) => {
              const box = dateBox(e.date)
              return (
                <article
                  key={e.slug || e.title}
                  className="glass lift group flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-parchment to-navy-50">
                    <img
                      src={e.image || upcomingPhotos[idx]}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/35 to-transparent" />
                    {e.tag && (
                      <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-white">
                        {e.tag}
                      </span>
                    )}
                    {box && (
                      <span className="absolute right-3 top-3 flex h-14 w-12 flex-col items-center justify-center rounded-xl bg-white text-center shadow-chip">
                        <span className="text-[10px] font-semibold uppercase text-gold-700">{box.mon}</span>
                        <span className="text-lg font-extrabold leading-none text-ink">{box.day}</span>
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="flex items-center gap-1.5 text-[12px] text-soft">
                      <Icon name="calendar" className="h-3.5 w-3.5 text-gold-600" />
                      {[e.date, e.time].filter(Boolean).join(' · ')}
                    </p>
                    <h3 className="mt-1.5 text-[15px] font-bold leading-snug">{e.title}</h3>
                    {e.location && (
                      <p className="mt-1 flex items-center gap-1.5 text-[12px] text-soft">
                        <Icon name="pin" className="h-3.5 w-3.5 text-gold-600" />
                        {e.location}
                      </p>
                    )}
                    <div className="flex-1 pb-4" />
                    <div className="flex gap-2 border-t border-line pt-4">
                      <Link to={e.slug ? `/matukio/${e.slug}` : '/matukio'} className="btn-gold flex-1 !px-3 !py-2 !text-[12.5px]">
                        Maelezo
                      </Link>
                      {e.requiresRegistration && (
                        <Link to={`/matukio/${e.slug}`} className="btn-navy flex-1 !px-3 !py-2 !text-[12.5px]">
                          Jisajili
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </Section>
      )}

      <Welcome />
      <MinistriesStrip />
      <CareAndVisit />

      {/* ---------------- NJIA ZA KUSHIRIKI ---------------- */}
      {steps.length > 0 && (
        <Section tint="white">
          <SectionTitle center eyebrow="Shiriki" title="Njia rahisi za kujiunga na huduma" />
          <div className="relative mx-auto mb-8 hidden max-w-4xl md:block" aria-hidden>
            <div className="absolute inset-x-[16%] top-1/2 h-[2px] -translate-y-1/2 bg-gold-300" />
            <div className="relative flex justify-around">
              {steps.map((_, i) => (
                <span key={i} className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sm font-bold text-gold-300 shadow-chip">
                  {String(i + 1).padStart(2, '0')}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <Link
                key={s.to}
                to={s.to}
                className="glass lift group relative overflow-hidden rounded-3xl p-7"
              >
                <span className="absolute right-6 top-4 text-5xl font-extrabold tracking-tight text-gold-500/25">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="icon-tile h-12 w-12 rounded-2xl">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-soft">{s.text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-gold-700">
                  Anza hapa
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <FindUs />

      {/* ---------------- DIRECTORY ---------------- */}
      <Section tint="cream">
        <SectionTitle eyebrow="Tembelea" title="Sehemu za tovuti" />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {homeLinks.map((l, i) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="glass lift group flex items-center gap-4 rounded-2xl px-4 py-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-parchment text-xs font-bold tabular-nums text-gold-700">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-[15px] font-semibold text-ink">{l.label}</span>
                <Icon
                  name="arrow"
                  className="h-4 w-4 shrink-0 text-ink/30 transition-all group-hover:translate-x-0.5 group-hover:text-gold-600"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- ANNOUNCEMENTS ---------------- */}
      {announcements.length > 0 && (
        <Section tint="white">
          <SectionTitle eyebrow="Matangazo" title="Yanayoendelea kanisani" />
          <div className="grid gap-5 md:grid-cols-3">
            {announcements.slice(0, 3).map((a, i) => (
              <Link
                to={a.slug ? `/habari/${a.slug}` : '/habari'}
                key={a.slug || a.title}
                className="glass lift group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="aspect-[16/9] overflow-hidden bg-navy-100">
                  <img
                    src={a.image || newsPhotos[i]}
                    alt={a.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[12px] font-semibold text-gold-700">{a.date}</p>
                  <h3 className="mt-1 text-base font-bold">{a.title}</h3>
                  <p className="mt-1 line-clamp-3 flex-1 text-sm leading-relaxed text-soft">{a.text}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8">
            <Link to="/habari" className="btn-navy">
              Habari zote
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </Section>
      )}
    </>
  )
}
