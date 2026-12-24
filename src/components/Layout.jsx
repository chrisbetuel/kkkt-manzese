import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import FloatingWhatsApp from './FloatingWhatsApp.jsx'
import FloatingRegister from './FloatingRegister.jsx'
import Reveal from './Reveal.jsx'

function PageLoading() {
  return (
    <div className="container-x min-h-screen py-20" aria-busy="true">
      <div className="h-8 w-1/2 animate-pulse rounded-lg bg-navy-100" />
      <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-navy-100" />
    </div>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const last = useRef(pathname)

  // mpito laini kati ya kurasa: opacity pekee, ili menyu na madirisha ibukizi yabaki yanavyofanya kazi
  useEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    main.current?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <div aria-hidden className="ambient no-print"><i /><i /><i /></div>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-cream"
      >
        Rukia kwenye maudhui
      </a>
      <Navbar />
      <main id="main" ref={main} className="flex min-h-[75vh] flex-1 flex-col [&>*]:w-full [&>*]:shrink-0 [&>section:last-of-type]:grow">
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <FloatingRegister />
      <FloatingWhatsApp />
      <Reveal />
    </div>
  )
}
