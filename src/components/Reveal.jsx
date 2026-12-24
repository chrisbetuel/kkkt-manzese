import { useLayoutEffect } from 'react'

const TARGETS = 'main .grid > *, [data-reveal]'
// fomu, kalenda, dirisha ibukizi na vishikilia-nafasi haviguswi
const SKIP = 'form, [data-no-reveal], [aria-busy], [role="dialog"]'
const STEP = 80 // ms kati ya kadi na kadi
const DURATION = 750 // ms — ilingane na [data-rv] kwenye index.css

/**
 * Kuonekana kwa upole unaposogeza ukurasa (tovuti nzima, bila maktaba ya nje).
 * Hutumia sifa ya data-rv, si className, ili React isiifute inapochora upya.
 */
export default function Reveal() {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const seen = new WeakSet()
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach(({ target: el }, i) => {
            io.unobserve(el)
            const delay = Math.min(i, 6) * STEP
            el.style.setProperty('--rv-delay', `${delay}ms`)
            el.dataset.rv = 'in'
            // baada ya kumaliza, kipengele kirudi kawaida (hover isichelewe)
            setTimeout(() => {
              delete el.dataset.rv
              el.style.removeProperty('--rv-delay')
            }, delay + DURATION + 250)
          })
      },
      // ukingo mrefu juu: kilichopitwa haraka hakibaki kimefichwa
      { rootMargin: '99999px 0px -6% 0px' },
    )

    const add = (el) => {
      if (seen.has(el)) return
      seen.add(el)
      if (el.closest(SKIP) || el.parentElement?.closest('[data-rv]')) return
      el.dataset.rv = 'wait'
      io.observe(el)
    }
    const scan = (node) => {
      if (node.nodeType !== 1) return
      if (node.matches(TARGETS)) add(node)
      node.querySelectorAll(TARGETS).forEach(add)
    }

    scan(document.body)
    // maudhui yanayofika baadaye (API au ukurasa mpya)
    const mo = new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(scan)))
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
      document.querySelectorAll('[data-rv]').forEach((el) => delete el.dataset.rv)
    }
  }, [])

  return null
}
