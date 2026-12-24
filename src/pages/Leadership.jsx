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

/** Safu moja ya muundo wa uongozi: ngazi, chombo na nafasi zake. */
function StructureColumn({ no, icon, title, text, href, people = [], children }) {
  return (
    <div className="rounded-3xl border border-line bg-white p-6 md:p-5 lg:p-7">
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-950 text-gold-300"><Icon name={icon} className="h-5 w-5" /></span>
        <span aria-hidden className="font-display text-3xl font-extrabold text-gold-300">{no}</span>
      </div>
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

const COMMITTEE_EMPTY = 'Majina ya wenyeviti yatawekwa hapa.'

export default function Leadership() {
  const { leadership } = useSite()
  const { office, council, committees } = leadership
  // jina la Katibu hutoka kwenye orodha ya viongozi, ili libadilike admin akibadilisha
  const secretary = council.find((p) => p.role === 'Katibu wa Usharika')?.name
  const [zoom, setZoom] = useState(null) // { src, caption }
  useMeta('Uongozi wa Usharika')

  return (
    <>
      <PageIntro
        crumbs={['Uongozi']}
        eyebrow="Uongozi"
        title="Uongozi wa Usharika"
        intro="Uongozi wa usharika una ngazi kuu tatu: Ofisi Kuu, Baraza la Wazee na Kamati Tendaji."
      />

      <Section tint="cream" className="!py-12 sm:!py-16">
        <h2 className="mb-6 text-2xl font-extrabold">Muundo wa uongozi</h2>
        <div className="grid gap-5 md:grid-cols-3">
          <StructureColumn no="1" icon="building" title="Ofisi Kuu" text="Watumishi wa kanisa" href="#ofisi-kuu" people={office} />
          <StructureColumn no="2" icon="users" title="Baraza la Wazee" text="Wazee wote wa usharika, wakiongozwa na Katibu wa Usharika" href="#baraza-la-wazee" people={council} />
          <StructureColumn no="3" icon="shield" title="Kamati Tendaji" text="Wenyeviti wa kamati zote za usharika" href="#kamati-tendaji"
            people={committees.filter((c) => c.chairperson).map((c) => ({ role: c.name, name: c.chairperson }))}>
            {!committees.some((c) => c.chairperson) && <li className="text-sm text-soft">{COMMITTEE_EMPTY}</li>}
          </StructureColumn>
        </div>
      </Section>

      <Section tint="white" id="ofisi-kuu" className="scroll-mt-20">
        <SectionTitle eyebrow="Watumishi wa kanisa" title="Ofisi Kuu" intro="Watumishi wanaoendesha huduma na shughuli za kila siku za usharika." />
        <LeaderGrid people={office} onView={setZoom} />
      </Section>

      <Section tint="cream" id="baraza-la-wazee" className="scroll-mt-20">
        <SectionTitle eyebrow="Uongozi wa usharika" title="Baraza la Wazee" intro={`Linajumuisha wazee wote wa usharika, wakiongozwa na Katibu wa Usharika${secretary ? `, ${secretary}` : ''}.`} />
        <LeaderGrid people={council} onView={setZoom} />
      </Section>

      <Section tint="white" id="kamati-tendaji" className="scroll-mt-20">
        <SectionTitle eyebrow="Kamati za usharika" title="Kamati Tendaji" intro="Inaundwa na wenyeviti wa kamati zote za usharika." />
        {committees.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {committees.map((c) => (
              <li key={c.name} className="flex items-center gap-4 rounded-2xl border border-line bg-cream p-4">
                <Avatar
                  src={c.photo}
                  name={c.chairperson}
                  className="h-16 w-16 shrink-0 rounded-full"
                  onView={() => setZoom({ src: c.photo, caption: `${c.chairperson} — Mwenyekiti, ${c.name}` })}
                />
                <div className="min-w-0">
                  <h3 className="font-bold text-ink">{c.name}</h3>
                  {c.chairperson && <p className="text-sm text-soft">Mwenyekiti: <span className="font-semibold text-ink">{c.chairperson}</span></p>}
                  {c.description && <p className="mt-1 text-[13px] text-soft">{c.description}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-line bg-cream p-6 text-[15px] text-soft">{COMMITTEE_EMPTY}</p>
        )}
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
