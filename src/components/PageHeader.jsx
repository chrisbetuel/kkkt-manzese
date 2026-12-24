import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { photo } from '../lib/photos.js'

/**
 * Kichwa cha ukurasa: picha ya usharika chini ya navy, njia (crumbs), eyebrow, kichwa na utangulizi.
 * `image` ni jina la picha kwenye lib/photos.js.
 */
export default function PageHeader({ crumbs = [], eyebrow, title, subtitle, image = 'maombi-ibada', children }) {
  // eyebrow inayorudia njia au kichwa haionyeshwi mara mbili
  const kicker = eyebrow && eyebrow !== crumbs[crumbs.length - 1] && eyebrow !== title ? eyebrow : null

  return (
    <section className="page-hero" data-no-reveal>
      <img src={photo(image, true)} alt="" decoding="async" className="page-hero-photo" />
      <div aria-hidden className="page-hero-shade" />
      <div aria-hidden className="glow glow-gold -right-24 -top-32 h-96 w-96" />
      <div aria-hidden className="glow glow-blue -bottom-40 left-1/4 h-96 w-96" />

      <div className="container-x relative pb-11 pt-7 sm:pb-16 sm:pt-9">
        <nav aria-label="Njia" className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-white/70">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 transition-colors hover:border-gold-300 hover:text-white"
          >
            <Icon name="home" className="h-3.5 w-3.5" />
            Nyumbani
          </Link>
          {crumbs.map((c) => (
            <span key={c} className="flex min-w-0 items-center gap-2">
              <Icon name="next" className="h-3.5 w-3.5 shrink-0 text-gold-400" />
              <span className="max-w-[60vw] truncate font-semibold text-white sm:max-w-md">{c}</span>
            </span>
          ))}
        </nav>

        <div key={title} className="stagger-in mt-8 max-w-3xl sm:mt-11">
          {kicker && (
            <p className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-300">
              <span className="h-[2px] w-7 shrink-0 rounded-full bg-gold-400" />
              {kicker}
            </p>
          )}
          <h1 className="text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.08] tracking-[-0.03em] !text-white">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-white/75 sm:text-base">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
