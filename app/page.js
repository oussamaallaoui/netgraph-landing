'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import BetaSignupNotice from '../components/BetaSignupNotice'
import FictionalExampleNote from '../components/FictionalExampleNote'
import { buildIndex, match } from '../lib/match.js'
import { draftMessage } from '../lib/drafts.js'

// Fictional example for the landing page (#63). The why and the draft are the strings
// match() and draftMessage() return for this contact, this request and the « vous » tone.
const REQUEST = 'Trouver ma prochaine mission de conseil en finance'

const SARA = {
  id: 'example-sara',
  firstName: 'Sara',
  lastName: 'B.',
  fullName: 'Sara B.',
  company: 'Quartzia Conseil',
  position: 'Associée',
  connectedOn: null,
  profileUrl: null,
  email: null,
  phone: null,
  sources: ['sample'],
}

const EXAMPLE = match(REQUEST, buildIndex([SARA]))
const WHY = EXAMPLE.results[0].why
const DRAFT = draftMessage({ contact: SARA, request: REQUEST, kind: 'help', tone: 'vous' }).body

const ME = { id: 'me', x: 160, y: 190, label: 'Vous' }

const NODES = [
  { id: 'sara', x: 400, y: 90, label: 'Sara', org: 'Quartzia' },
  { id: 'amine', x: 470, y: 190, label: 'Amine', org: 'Zélia' },
  { id: 'nadia', x: 400, y: 290, label: 'Nadia', org: 'Audivia' },
]

const EDGES = [['me', 'sara'], ['me', 'amine'], ['me', 'nadia']]

function nodeById(id) {
  return id === 'me' ? ME : NODES.find(n => n.id === id)
}

function RequestGraph() {
  return (
    <div>
      <div className="px-5 pt-5">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 bg-white">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" stroke="#5A5A6E" strokeWidth="1.5"/>
            <path d="M10.5 10.5L14 14" stroke="#5A5A6E" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span className="text-sm text-ink flex-1 min-w-0">{REQUEST}</span>
        </div>
      </div>

      <div className="relative w-full" style={{ height: 380 }}>
        <svg width="100%" height="100%" viewBox="0 0 640 380" preserveAspectRatio="xMidYMid meet"
          role="img" aria-label="Vos contacts : Vous, Sara, Amine et Nadia">
          {EDGES.map(([a, b], i) => {
            const A = nodeById(a), B = nodeById(b)
            const on = b === 'sara'
            return (
              <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y}
                stroke={on ? '#4B3FCC' : '#D1D5DB'}
                strokeWidth={on ? 2.5 : 1}
                opacity={on ? 1 : 0.6} />
            )
          })}

          <g>
            <circle cx={ME.x} cy={ME.y} r={32} fill="#0E0E0E" />
            <text x={ME.x} y={ME.y + 4} textAnchor="middle" fontSize={12} fontWeight={600}
              fill="#fff" className="font-sans">Vous</text>
          </g>

          {NODES.map(n => {
            const isResult = n.id === 'sara'
            return (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r={isResult ? 34 : 30}
                  fill={isResult ? '#4B3FCC' : '#F3F4F6'}
                  stroke={isResult ? '#4B3FCC' : '#D1D5DB'}
                  strokeWidth={isResult ? 2 : 1} />
                <text x={n.x} y={n.y - 4} textAnchor="middle" fontSize={12} fontWeight={600}
                  fill={isResult ? '#fff' : '#374151'} className="font-sans">
                  {n.label}
                </text>
                <text x={n.x} y={n.y + 11} textAnchor="middle" fontSize={9}
                  fill={isResult ? '#fff' : '#5A5A6E'} className="font-sans">
                  {n.org}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-4 flex-wrap justify-center text-xs text-slate">
          <span className="flex items-center gap-1.5"><span className="w-5 h-px bg-gray-300"/>Vos contacts</span>
        </div>
      </div>

      <div className="px-5 pb-5">
        <div className="flex items-start gap-3 p-4 rounded-2xl bg-mist">
          <div className="w-10 h-10 rounded-xl bg-violet text-white text-sm font-semibold flex items-center justify-center flex-shrink-0">
            SB
          </div>
          <div className="min-w-0">
            <p className="text-sm text-ink"><span className="font-semibold">Sara B.</span> · Associée, Quartzia Conseil</p>
            <p className="text-xs text-slate mt-0.5">{WHY}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function AgentCard() {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-50">
        <span className="text-xs text-slate">Exemple de brouillon</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-violet">
          <span className="w-1.5 h-1.5 rounded-full bg-signal"/>Brouillon
        </span>
      </div>
      <div className="p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-light text-violet text-sm font-semibold flex items-center justify-center flex-shrink-0">SB</div>
          <div className="min-w-0">
            <p className="text-sm text-ink"><span className="font-semibold">Sara B.</span> · Associée, Quartzia Conseil</p>
          </div>
        </div>

        <div className="rounded-2xl bg-mist p-4 text-sm text-ink leading-relaxed whitespace-pre-wrap">{DRAFT}</div>

        <p className="text-sm text-slate leading-relaxed">
          Dans l'essai, vous copiez le message ou vous l'ouvrez dans votre messagerie. Rien n'est envoyé sans votre accord.
        </p>
      </div>
    </div>
  )
}

const STEP_ICONS = {
  import: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 3v9M6 8l4 4 4-4M4 15h12" stroke="#4B3FCC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  ask: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="5.5" stroke="#4B3FCC" strokeWidth="1.5"/>
      <path d="M13 13l4 4" stroke="#4B3FCC" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  agent: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 5h12v8H9l-3 3v-3H4z" stroke="#4B3FCC" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
}

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <div className="min-h-screen bg-[#FAFAFA]">

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200
        ${scrolled ? 'bg-white/90 backdrop-blur border-b border-gray-100' : 'bg-transparent'}`}>
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="6"  r="3" fill="#4B3FCC"/>
              <circle cx="4"  cy="17" r="3" fill="#4B3FCC" opacity=".6"/>
              <circle cx="18" cy="17" r="3" fill="#4B3FCC" opacity=".6"/>
              <line x1="11" y1="9" x2="4"  y2="14" stroke="#4B3FCC" strokeWidth="1.5" opacity=".5"/>
              <line x1="11" y1="9" x2="18" y2="14" stroke="#4B3FCC" strokeWidth="1.5" opacity=".5"/>
              <line x1="4"  y1="17" x2="18" y2="17" stroke="#4B3FCC" strokeWidth="1.5" opacity=".3"/>
            </svg>
            <span className="font-semibold text-ink tracking-tight">NetGraph</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/essayer"
              className="whitespace-nowrap rounded text-sm font-medium text-violet hover:text-violet-dark underline-offset-2 hover:underline
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">
              <span className="sm:hidden">Essayer</span>
              <span className="hidden sm:inline">Essayer maintenant</span>
            </Link>
            <a href="#beta"
              className="whitespace-nowrap px-4 py-1.5 rounded-lg bg-violet text-white text-sm font-medium
                hover:bg-violet-dark transition-colors
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">
              Beta
            </a>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
            bg-violet-light text-violet text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-signal"></span>
            Inscriptions à la beta bientôt ouvertes
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold text-ink leading-[1.12] tracking-tight mb-6">
            Votre réseau a plus de valeur<br className="hidden sm:block"/>
            <span className="text-violet"> que vous ne le pensez.</span>
          </h1>

          <p className="text-lg text-slate leading-relaxed max-w-xl mx-auto mb-10">
            Dites à NetGraph ce que vous cherchez. Il trouve, parmi les contacts que vous avez importés, les personnes qui peuvent vous aider — et qui peut vous présenter dans une entreprise.
          </p>

          <div className="max-w-md mx-auto mb-6">
            <a href="#beta"
              className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-2xl
                bg-violet text-white font-medium text-base hover:bg-violet-dark
                transition-all hover:shadow-lg hover:shadow-violet/20
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">
              Les inscriptions ouvrent bientôt
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <p className="text-xs text-slate mt-2">Aucune carte requise · Essai sans inscription</p>
            <Link href="/essayer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium
                text-violet hover:bg-violet-light transition-colors motion-reduce:transition-none
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet">
              Essayer maintenant
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6 text-sm text-slate flex-wrap">
            {['Téléphone', 'LinkedIn', 'Instagram (bientôt)', 'Excel (bientôt)'].map(s => (
              <span key={s} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-gray-300"/>
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-50">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-gray-200"/>
                <div className="w-2.5 h-2.5 rounded-full bg-gray-200"/>
                <div className="w-2.5 h-2.5 rounded-full bg-gray-200"/>
              </div>
              <span className="text-xs text-slate ml-2">Nouvelle demande</span>
            </div>
            <RequestGraph />
          </div>
          <FictionalExampleNote />
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-ink mb-5 leading-snug">
            Savoir qui, dans vos contacts, peut vous aider.
          </h2>
          <p className="text-slate text-base leading-relaxed">
            Votre prochaine mission, votre prochain client ou votre prochain investisseur
            connaît quelqu'un que vous connaissez. Le problème, c'est de savoir qui —
            et d'oser demander. NetGraph trouve, parmi les contacts que vous avez importés, qui peut vous aider, et prépare la demande.
          </p>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-ink mb-3">
              Une demande, les bonnes personnes, classées
            </h2>
            <p className="text-slate text-sm">
              « {REQUEST} » — chaque piste dit pourquoi cette personne peut vous aider.
            </p>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100">
            <div className="w-10 h-10 rounded-xl bg-violet-light text-violet text-sm font-semibold
              flex items-center justify-center flex-shrink-0">
              SB
            </div>
            <div className="flex-1 min-w-0">
              <span className="font-medium text-ink text-sm">{SARA.fullName} · <span className="font-normal text-slate">Associée, Quartzia Conseil</span></span>
              <p className="text-xs text-slate mt-0.5">{WHY}</p>
            </div>
          </div>
          <FictionalExampleNote />
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-semibold text-ink text-center mb-12">
            De votre besoin à la bonne introduction en 3 étapes
          </h2>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                n: '01', icon: STEP_ICONS.import,
                title: 'Importez vos contacts',
                desc: "Téléphone et LinkedIn aujourd'hui, Instagram et Excel bientôt.",
              },
              {
                n: '02', icon: STEP_ICONS.ask,
                title: 'Dites ce que vous cherchez',
                desc: 'Une mission, un client, un investisseur, une intro. NetGraph trouve qui peut vous aider parmi les contacts que vous avez importés.',
              },
              {
                n: '03', icon: STEP_ICONS.agent,
                title: 'Un message préparé, que vous envoyez vous-même.',
                desc: 'NetGraph prépare le message. Vous le relisez et vous l’envoyez vous-même.',
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="text-xs font-medium text-violet mb-3">{step.n}</div>
                <div className="w-10 h-10 rounded-xl bg-violet-light flex items-center justify-center mb-3">{step.icon}</div>
                <h3 className="font-semibold text-ink text-sm mb-2">{step.title}</h3>
                <p className="text-slate text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-semibold text-ink mb-4 leading-snug">
              Un message prêt, que vous envoyez vous-même.
            </h2>
            <p className="text-slate text-sm leading-relaxed mb-5">
              NetGraph prépare un message dans votre ton. Vous le relisez, vous le modifiez, et vous l’envoyez vous-même.
            </p>
            <ul className="space-y-2 text-sm text-slate">
              {[
                'Prépare le message, vous gardez la main',
                'Rien n\'est envoyé sans votre accord',
              ].map(t => (
                <li key={t} className="flex items-start gap-2">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="mt-1 flex-shrink-0">
                    <path d="M2 6l3 3 5-5" stroke="#4B3FCC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <AgentCard />
            <FictionalExampleNote />
          </div>
        </div>
      </section>

      <section id="beta" className="py-24 px-6">
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
              bg-violet-light text-violet text-xs font-medium mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-signal"/>
              Beta en préparation
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink mb-3">
              Les inscriptions ouvrent bientôt
            </h2>
            <p className="text-slate text-sm leading-relaxed">
              Les inscriptions ne sont pas encore ouvertes.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <BetaSignupNotice />
          </div>

          <div className="flex items-center justify-center gap-x-6 gap-y-2 flex-wrap mt-6 text-xs text-slate">
            {['Aucune carte requise', 'Vos contacts restent sur votre appareil', 'Aucun message sans votre accord'].map(g => (
              <span key={g} className="flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M2 6l3 3 5-5" stroke="#00C37A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 22 22" fill="none">
              <circle cx="11" cy="6"  r="3" fill="#4B3FCC"/>
              <circle cx="4"  cy="17" r="3" fill="#4B3FCC" opacity=".5"/>
              <circle cx="18" cy="17" r="3" fill="#4B3FCC" opacity=".5"/>
              <line x1="11" y1="9" x2="4"  y2="14" stroke="#4B3FCC" strokeWidth="1.5" opacity=".4"/>
              <line x1="11" y1="9" x2="18" y2="14" stroke="#4B3FCC" strokeWidth="1.5" opacity=".4"/>
            </svg>
            <span className="text-sm text-slate">NetGraph © 2026</span>
          </div>
          <p className="text-xs text-slate">
            Casablanca, Maroc
          </p>
        </div>
      </footer>

    </div>
  )
}
