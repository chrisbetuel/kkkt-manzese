import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'

/** Kitufe cha usajili wa washirika kinachoelea juu ya kile cha WhatsApp (tovuti nzima). */
export default function FloatingRegister() {
  const { pathname } = useLocation()
  const [reading, setReading] = useState(false) // kwenye simu na tableti, baki na ikoni tu mtu anaposoma

  useEffect(() => {
    const onScroll = () => setReading(window.scrollY > 260)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (pathname.startsWith('/jisajili')) return null

  return (
    <Link
      to="/jisajili"
      aria-label="Jisajili kama mshirika / Member Registration"
      className={`pulse-ring group fixed bottom-[4.75rem] right-4 z-40 flex items-center gap-2.5 rounded-full border border-gold-500/60 bg-ink py-2.5 pl-2.5 text-cream shadow-lg transition-transform duration-300 hover:-translate-y-1 active:scale-95 sm:bottom-[5.75rem] sm:right-6 lg:pr-4 ${reading ? 'pr-2.5' : 'pr-4'}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-ink transition-colors group-hover:bg-gold-300">
        <Icon name="church" className="h-[18px] w-[18px]" strokeWidth={2} />
      </span>
      <span className={`leading-tight lg:block ${reading ? 'hidden' : ''}`}>
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em]">Jisajili</span>
        <span className="hidden text-[10px] text-cream/60 sm:block">Member Registration</span>
      </span>
    </Link>
  )
}
