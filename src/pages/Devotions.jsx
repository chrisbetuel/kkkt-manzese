import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useApi } from '../lib/api.js'
import { useLang, useMeta } from '../lib/prefs.jsx'
import { todayInTanzania, validDate, verseFor } from '../lib/dailyVerse.js'
import { fmtDate, waShare } from '../lib/format.js'
import { photo } from '../lib/photos.js'

const SERIF = { fontFamily: 'Georgia, "Times New Roman", serif' }
const shareBtn =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-bold text-ink transition-colors hover:border-gold-400 hover:text-gold-700'

/** Tarehe ya leo; hubadilika yenyewe usiku wa manane hata ukurasa ukiwa umeachwa wazi. */
function useToday() {
  const [today, setToday] = useState(() => todayInTanzania())
  useEffect(() => {
    const check = () => setToday(todayInTanzania())
    const id = setInterval(check, 60_000)
    document.addEventListener('visibilitychange', check)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', check)
    }
  }, [])
  return today
}

function Share({ d }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const url = `${window.location.origin}/neno-la-leo/${d.date}`
  const text = `*NENO LA LEO*\n“${d.verseText}”\n— ${d.verseReference}`
  const plain = `“${d.verseText}” — ${d.verseReference}`

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${plain}\n${url}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* kivinjari kimezuia kunakili */
    }
  }

  return (
    <div className="mt-8 border-t border-gold-200 pt-7">
      <p className="text-center text-sm font-semibold text-soft">{t('Mshirikishe mwingine neno hili', 'Share this word with someone')}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-2.5">
        <a href={waShare(text, url)} target="_blank" rel="noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#128c4b] px-6 text-sm font-bold text-white transition-colors hover:bg-[#0e733d]">
          <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
        </a>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className={shareBtn}>
          <Icon name="facebook" className="h-4 w-4" /> Facebook
        </a>
        <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(plain.length > 250 ? `${t('Neno la Leo', 'Word of the Day')}: ${d.verseReference}` : plain)}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className={shareBtn}>
          X (Twitter)
        </a>
        <a href={`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(plain)}`} target="_blank" rel="noreferrer" className={shareBtn}>
          Telegram
        </a>
        {typeof navigator.share === 'function' && (
          <button type="button" onClick={() => navigator.share({ title: 'Neno la Leo', text: plain, url }).catch(() => {})} className={shareBtn}>
            <Icon name="share" className="h-4 w-4" /> {t('Kwingine', 'More')}
          </button>
        )}
        <button type="button" onClick={copy} className={shareBtn} aria-live="polite">
          <Icon name={copied ? 'check' : 'copy'} className="h-4 w-4" /> {copied ? t('Imenakiliwa', 'Copied') : t('Nakili', 'Copy')}
        </button>
      </div>
    </div>
  )
}

/**
 * Neno la Leo: andiko moja kwa kila tarehe (src/data/nenoLaLeo.js), lilelile kwa watu wote.
 * Ofisi ikichapisha neno la siku hiyo kwenye admin, neno la ofisi ndilo linaloonyeshwa.
 */
export default function Devotions() {
  const params = useParams()
  const { t, lang } = useLang()
  const today = useToday()
  const date = validDate(params.date, today)
  const isToday = date === today
  const { data, loading } = useApi(isToday ? '/devotions/today' : `/devotions/${date}`)
  const office = data?.verseText && data.date === date ? data : null
  const d = office || verseFor(date)
  useMeta(`${t('Neno la Leo', 'Word of the Day')} — ${d.verseReference}`, d.verseText)

  return (
    <section className="relative isolate overflow-hidden bg-navy-950 px-4 py-14 sm:py-20">
      <img src={photo('maombi-ibada')} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(200,145,40,0.38),transparent_58%),linear-gradient(to_bottom,rgba(9,24,48,0.72),#091830)]" />

      <div aria-hidden className="glow glow-gold -left-32 top-10 -z-10 h-[30rem] w-[30rem]" />
      <div aria-hidden className="glow glow-blue -right-40 bottom-0 -z-10 h-[34rem] w-[34rem]" />

      <header className="stagger-in text-center text-white">
        <svg viewBox="0 0 24 34" aria-hidden className="mx-auto h-11 w-8 fill-gold-300"><path d="M10 0h4v10h10v4H14v20h-4V14H0v-4h10z" /></svg>
        <h1 className="mt-4 text-[clamp(2.4rem,9vw,4.75rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-white">Neno la Leo</h1>
        <p className="mt-4 text-base font-semibold text-gold-200 sm:text-lg">
          <time dateTime={date}>{fmtDate(`${date}T12:00:00`, { lang, weekday: true })}</time>
        </p>
      </header>

      <article className="floaty relative mx-auto mt-9 max-w-3xl rounded-[30px] border border-white/25 bg-white/15 p-2 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.75),0_0_70px_-20px_rgba(229,185,114,0.45)] backdrop-blur-md sm:mt-12 sm:p-3">
        <div className="rounded-[22px] border border-gold-300/70 bg-gradient-to-b from-parchment to-white to-60% px-5 py-9 sm:px-12 sm:py-12">
          {loading ? (
            <div className="min-h-[320px] animate-pulse space-y-4" role="status" aria-label={t('Inapakia', 'Loading')}>
              <div className="mx-auto h-6 w-11/12 rounded bg-gold-100" />
              <div className="mx-auto h-6 w-4/5 rounded bg-gold-100" />
              <div className="mx-auto h-6 w-1/2 rounded bg-gold-100" />
            </div>
          ) : (
            <>
              <figure className="text-center">
                <blockquote
                  style={SERIF}
                  className={`text-balance leading-[1.45] text-ink ${d.verseText.length > 200 ? 'text-xl sm:text-2xl' : 'text-[1.45rem] sm:text-[2rem]'}`}
                >
                  “{d.verseText}”
                </blockquote>
                <figcaption className="mt-6 text-lg font-extrabold text-gold-700 sm:text-xl">{d.verseReference}</figcaption>
              </figure>

              {d.reflection && (
                <div className="mt-8 border-t border-gold-200 pt-7 text-center">
                  <h2 className="text-base font-extrabold text-ink">{t('Tafakari ya leo', 'Reflection')}</h2>
                  {office ? (
                    <div className="prose-church mt-3 text-left text-[16.5px]" dangerouslySetInnerHTML={{ __html: d.reflection }} />
                  ) : (
                    <p className="mx-auto mt-3 max-w-xl text-[17px] leading-relaxed text-ink/80">{d.reflection}</p>
                  )}
                </div>
              )}
              {d.prayer && (
                <div className="mt-7 text-center">
                  <h2 className="text-base font-extrabold text-ink">{t('Sala', 'Prayer')}</h2>
                  <p className="mx-auto mt-3 max-w-xl whitespace-pre-line text-[17px] leading-relaxed text-ink/80">{d.prayer}</p>
                </div>
              )}
              {d.author && <p className="mt-6 text-center text-sm text-soft">{t('Imeandikwa na', 'Written by')} {d.author}</p>}
              <Share key={date} d={d} />
            </>
          )}
        </div>
      </article>

      {!isToday && (
        <p className="mt-8 text-center">
          <Link to="/neno-la-leo" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-gold-200 hover:text-white">
            {t('Soma neno la leo', 'Read today’s word')} <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </p>
      )}

      {!loading && !office && (
        <p className="mx-auto mt-8 max-w-2xl text-center text-[12px] leading-relaxed text-white/60">
          Maandiko: Biblica® Toleo Wazi Neno: Bibilia Takatifu™, © 1984, 1989, 2009, 2015 Biblica, Inc.{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.sw" target="_blank" rel="noreferrer" className="underline hover:text-white">CC BY-SA 4.0</a>
          {' · '}
          <a href="https://ebible.org/details.php?id=swhonen" target="_blank" rel="noreferrer" className="underline hover:text-white">eBible.org</a>
          {'. '}Alama za uandishi zimerekebishwa kidogo.
        </p>
      )}
    </section>
  )
}
