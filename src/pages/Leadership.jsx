import { useState } from 'react'
import { Section, SectionTitle } from '../components/Section.jsx'
import Icon from '../components/Icon.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { PageIntro } from '../components/ui.jsx'
import { useMeta } from '../lib/prefs.jsx'
import { useSite } from '../content.jsx'

function Contact({ phone, email }) {
  if (!phone && !email) return null
  return (
    <div className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 text-[13px]">
      {phone && (
        <a
          href={`tel:${phone.replace(/\s/g, '')}`}
          className="flex items-center gap-2 text-ink/65 transition-colors hover:text-gold-700"
        >
          <Icon name="phone" className="h-3.5 w-3.5 shrink-0 text-gold-500" />
          {phone}
        </a>
      )}
      {email && (
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-2 break-all text-ink/65 transition-colors hover:text-gold-700"
        >
          <Icon name="mail" className="h-3.5 w-3.5 shrink-0 text-gold-500" />
          {email}
        </a>
      )}
    </div>
  )
}

function Avatar({ src, name, className = '', onView }) {
  if (src)
    return (
      <button
        type="button"
        onClick={onView}
        className={`group relative block overflow-hidden ${className}`}
        aria-label={`Tazama picha ya ${name}`}
      >
        <img
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-950/0 text-white/0 transition-all group-hover:bg-navy-950/25 group-hover:text-white/90">
          <Icon name="gallery" className="h-6 w-6" />
        </span>
      </button>
    )
  const clean = /JAZA/i.test(name || '') ? '' : name || ''
  const initial = clean.trim().replace(/[^\p{L}]/gu, '')[0]
  return (
    <div className={`flex items-center justify-center bg-navy-950 ${className}`}>
      {initial ? (
        <span className="font-display text-4xl font-bold uppercase text-gold-400/60">{initial}</span>
      ) : (
        <Icon name="user" className="h-2/5 w-2/5 text-gold-400/40" />
      )}
    </div>
  )
}

/** Kadi moja ya kiongozi: picha, nafasi, jina, majukumu na mawasiliano. */
function LeaderCard({ person: p, onView }) {
  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <Avatar
        src={p.photo}
        name={p.name}
        className="aspect-[4/3] w-full sm:aspect-square"
        onView={() => onView({ src: p.photo, caption: `${p.name} — ${p.role}` })}
      />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-700">{p.role}</p>
        <h3 className="mt-1 text-lg font-bold">{p.name}</h3>
        {p.bio && <p className="mt-2 text-sm leading-relaxed text-soft">{p.bio}</p>}
        <div className="flex-1" />
        <Contact phone={p.phone} email={p.email} />
      </div>
    </li>
  )
}

function LeaderGrid({ people, onView }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {people.map((p) => <LeaderCard key={`${p.role}-${p.name}`} person={p} onView={onView} />)}
    </ul>
  )
}

/** Safu moja ya muundo wa uongozi: chombo na nafasi zake. */
function StructureColumn({ icon, title, text, href, people, children }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-950 text-gold-300"><Icon name={icon} className="h-5 w-5" /></span>
      <h3 className="mt-4 text-xl font-extrabold"><a href={href} className="hover:text-gold-700">{title}</a></h3>
      <p className="mt-1 text-sm text-soft">{text}</p>
      <ul className="mt-5 space-y-3 border-l-2 border-gold-300 pl-4">
        {people.map((p) => (
          <li key={`${p.role}-${p.name}`} className="text-sm">
            <span className="block font-semibold text-ink">{p.role}</span>
            <span className="block text-soft">{p.name}</span>
          </li>
        ))}
        {children}
      </ul>
    </div>
  )
}

export default function Leadership() {
  const { leadership } = useSite()
  const { office, council, committees } = leadership
  const [zoom, setZoom] = useState(null) // { src, caption }
  useMeta('Uongozi wa Usharika')

  return (
    <>
      <PageIntro
        crumbs={['Uongozi']}
        eyebrow="Uongozi"
        title="Uongozi wa Usharika"
        intro="Usharika una vyombo viwili tofauti: Ofisi Kuu ya Usharika yenye watumishi walioajiriwa, na Baraza la Wazee linalosimamia uongozi wa usharika."
      />

      <Section tint="cream" className="!py-12 sm:!py-16">
        <h2 className="mb-6 text-2xl font-extrabold">Muundo wa uongozi</h2>
        <div className="grid items-start gap-5 md:grid-cols-2">
          <StructureColumn icon="building" title="Ofisi Kuu ya Usharika" text="Watumishi wa kanisa" href="#ofisi-kuu" people={office} />
          <StructureColumn icon="users" title="Baraza la Wazee" text="Usimamizi na uongozi wa usharika" href="#baraza-la-wazee" people={council}>
            <li className="text-sm">
              <a href="#kamati-ya-utendaji" className="block font-semibold text-ink hover:text-gold-700">Kamati ya Utendaji</a>
              <span className="block text-soft">Wenyeviti wa kamati zote za usharika</span>
            </li>
          </StructureColumn>
        </div>
      </Section>

      <Section tint="white" id="ofisi-kuu" className="scroll-mt-20">
        <SectionTitle eyebrow="Watumishi wa kanisa" title="Ofisi Kuu ya Usharika" intro="Watumishi wanaoendesha huduma na shughuli za kila siku za usharika." />
        <LeaderGrid people={office} onView={setZoom} />
      </Section>

      <Section tint="cream" id="baraza-la-wazee" className="scroll-mt-20">
        <SectionTitle eyebrow="Uongozi wa usharika" title="Baraza la Wazee" intro="Chombo cha usimamizi na uongozi wa usharika." />
        <LeaderGrid people={council} onView={setZoom} />

        <div id="kamati-ya-utendaji" className="mt-12 scroll-mt-20 rounded-3xl border border-line bg-white p-6 sm:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">Chini ya Baraza la Wazee</p>
          <h3 className="mt-2 text-2xl font-extrabold">Kamati ya Utendaji</h3>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-soft">Inaundwa na wenyeviti wa kamati zote za usharika.</p>
          {committees.length > 0 && (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {committees.map((c) => (
                <li key={c.name} className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-4">
                  <Avatar
                    src={c.photo}
                    name={c.chairperson}
                    className="h-16 w-16 shrink-0 rounded-full"
                    onView={() => setZoom({ src: c.photo, caption: `${c.chairperson} — Mwenyekiti, ${c.name}` })}
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-ink">{c.name}</p>
                    {c.chairperson && <p className="text-sm text-soft">Mwenyekiti: <span className="font-semibold text-ink">{c.chairperson}</span></p>}
                    {c.description && <p className="mt-1 text-[13px] text-soft">{c.description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Section>

      <Lightbox
        src={zoom?.src}
        alt={zoom?.caption}
        caption={zoom?.caption}
        onClose={() => setZoom(null)}
      />
    </>
  )
}
