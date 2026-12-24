import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { useSite } from '../content.jsx'
import { waLink } from '../lib/wa.js'

const FOOTER_PAGES = [
  { label: 'Kuhusu Sisi', to: '/kuhusu' },
  { label: 'Uongozi', to: '/uongozi' },
  { label: 'Ratiba ya Ibada', to: '/ratiba' },
  { label: 'Idara na Vikundi', to: '/idara' },
  { label: 'Matukio', to: '/matukio' },
  { label: 'Neno la Leo', to: '/neno-la-leo' },
  { label: 'Maombi', to: '/maombi' },
  { label: 'Wasiliana', to: '/wasiliana' },
]

function ColTitle({ children }) {
  return (
    <h4 className="mb-4 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300">
      <span className="h-[2px] w-5 rounded-full bg-gold-500" />
      {children}
    </h4>
  )
}

export default function Footer() {
  const { church, services, involveOptions } = useSite()
  const year = new Date().getFullYear()
  const linkCls = 'text-[13px] leading-relaxed text-cream/70 transition-[color,padding] duration-300 hover:pl-1 hover:text-gold-200'
  const sundays = services.filter((s) => s.day === 'Jumapili').slice(0, 3)

  return (
    <footer className="relative isolate overflow-hidden bg-gradient-to-b from-navy-900 to-navy-950 text-cream">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      <div aria-hidden className="glow glow-gold -right-40 -top-40 -z-10 h-[30rem] w-[30rem] opacity-60" />
      <div aria-hidden className="glow glow-blue -bottom-52 -left-40 -z-10 h-[32rem] w-[32rem] opacity-70" />
      <div className="container-x py-12 sm:py-16">
        {/* Brand */}
        <div data-reveal className="border-b border-cream/10 pb-8 text-center sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-10 sm:text-left">
          <div>
          <div className="inline-flex sm:flex">
            <Logo light showText />
          </div>
          <p className="mx-auto mt-4 max-w-sm text-[13px] leading-relaxed text-cream/70 sm:mx-0">
            {church.fullName}. {church.tagline}.
          </p>
          </div>
          <div className="mt-5 flex justify-center gap-2.5 sm:mt-0">
            {[
              ['whatsapp', waLink(church.whatsapp || church.phone)],
              ['facebook', church.social.facebook],
              ['instagram', church.social.instagram],
              ['youtube', church.social.youtube],
            ]
              .filter(([, href]) => href)
              .map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-gold-400 hover:bg-gold-500 hover:text-ink active:scale-95"
              >
                <Icon name={name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns — kurasa na mawasiliano upana wote kwenye simu; 2 up on phones, 4 up from lg */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 pt-9 lg:grid-cols-4 lg:gap-8">
          <div data-reveal className="col-span-2 lg:col-span-1">
            <ColTitle>Kurasa</ColTitle>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 lg:block lg:space-y-2">
              {FOOTER_PAGES.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal>
            <ColTitle>Shiriki</ColTitle>
            <ul className="space-y-2">
              {involveOptions.map((o) => (
                <li key={o.to}>
                  <Link to={o.to} className={linkCls}>
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal>
            <ColTitle>Ibada za Jumapili</ColTitle>
            <ul className="space-y-2.5 text-[13px]">
              {sundays.map((s, i) => (
                <li key={i} className="text-cream/70">
                  <span className="block font-medium text-cream/90">{s.name}</span>
                  {s.time}
                </li>
              ))}
              <li>
                <Link to="/ratiba" className="text-[13px] font-semibold text-gold-300 hover:text-gold-200">
                  Ratiba kamili →
                </Link>
              </li>
            </ul>
          </div>

          <div data-reveal className="col-span-2 lg:col-span-1">
            <ColTitle>Wasiliana</ColTitle>
            <ul className="space-y-3 text-[13px] text-cream/70">
              <li className="flex gap-2.5">
                <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span className="leading-relaxed">{church.address}</span>
              </li>
              {church.phone && (
                <li className="flex gap-2.5">
                  <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <a href={`tel:${church.phone.replace(/\s/g, '')}`} className="hover:text-cream">
                    {church.phone}
                  </a>
                </li>
              )}
              <li className="flex gap-2.5">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${church.email}`} className="break-all hover:text-cream">
                  {church.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-1.5 py-5 text-center text-[12px] text-white/60 sm:flex-row sm:text-left">
          <p>© {year} {church.name}</p>
          <p>Kwa utukufu wa Mungu</p>
        </div>
      </div>
    </footer>
  )
}
