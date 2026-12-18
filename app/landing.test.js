// The landing page (app/page.js) rendered to static HTML (no jsdom; effects do not run).
import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import LandingPage from './page'
import { buildIndex, match } from '../lib/match.js'
import { draftMessage } from '../lib/drafts.js'

const html = renderToStaticMarkup(createElement(LandingPage))
const source = readFileSync(new URL('./page.js', import.meta.url), 'utf8')
const layoutSource = readFileSync(new URL('./layout.js', import.meta.url), 'utf8')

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
const WHY = match(REQUEST, buildIndex([SARA])).results[0].why
const DRAFT = draftMessage({ contact: SARA, request: REQUEST, kind: 'help', tone: 'vous' }).body

function decode(markup) {
  return markup
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

const text = decode(html)

describe('#47 — signups stay closed', () => {
  it('says signups open soon instead of showing the form', () => {
    expect(html).toContain('Inscriptions à la beta bientôt ouvertes')
    expect(html).toContain('Les inscriptions ouvrent bientôt')
    expect(html).toContain('Les inscriptions ne sont pas encore ouvertes.')
    expect(html).toContain('Nous ne collectons aucune donnée pour l&#x27;instant.')
  })

  it('no longer says the beta is open, and asks for no data', () => {
    for (const phrase of ['Accès beta ouvert', 'Rejoindre la beta gratuite', '<form', '<input', '<select']) {
      expect(html).not.toContain(phrase)
    }
  })

  it('keeps the nav « Beta » link to the section', () => {
    expect(html).toMatch(/<a[^>]*href="#beta"[^>]*>\s*Beta\s*<\/a>/)
  })

  it('renders the notice, never the form that calls /api/subscribe', () => {
    expect(source).toContain('<BetaSignupNotice />')
    expect(source).not.toContain('<SubscribeForm')
    expect(source).not.toContain('/api/subscribe')
  })
})

describe('#48 — promises', () => {
  it('makes no promise NetGraph does not keep', () => {
    for (const phrase of ['7 jours', '3 mois', '100 premiers', 'onboarding personnalisé', '100% privées', 'Gratuit · ']) {
      expect(html).not.toContain(phrase)
    }
  })

  it('shows the true texts', () => {
    for (const phrase of [
      'Aucune carte requise · Essai sans inscription',
      'Beta en préparation',
    ]) {
      expect(html).toContain(phrase)
    }
  })

  it('lists the three guarantees', () => {
    for (const g of ['Aucune carte requise', 'Vos contacts restent sur votre appareil', 'Aucun message sans votre accord']) {
      expect(html).toContain(`</svg>${g}</span>`)
    }
  })

  it('uses readable colours in the hero line, the #beta badge and the guarantees', () => {
    expect(html).toMatch(/<p class="[^"]*text-slate[^"]*">Aucune carte requise · Essai sans inscription<\/p>/)
    expect(html).toMatch(/<div class="[^"]*bg-violet-light text-violet[^"]*"><span class="[^"]*"><\/span>Beta en préparation<\/div>/)
    expect(html).not.toMatch(/animate-pulse"><\/span>Beta en préparation/)
    expect(html).toMatch(/<div class="[^"]*text-slate[^"]*"><span[^>]*><svg[^>]*aria-hidden="true"[^>]*>.*?<\/svg>Aucune carte requise<\/span>/)
  })
})

describe('#34 — fictional example', () => {
  const REAL_NAMES = /McKinsey|CIH Bank|Deloitte|BMCE|Attijari|\bOCP\b|Finance Is\./
  const NOTE = 'Exemple fictif — noms et entreprises inventés'

  it('names no real company, in the source or in the HTML', () => {
    expect(source).not.toMatch(REAL_NAMES)
    expect(html).not.toMatch(REAL_NAMES)
  })

  it('labels the graph nodes with the short fictional names', () => {
    const orgs = [...source.matchAll(/org: '([^']+)'/g)].map(m => m[1])
    expect(orgs).toEqual(['Quartzia', 'Zélia', 'Audivia'])
  })

  it('no longer shows the testimonials', () => {
    expect(html).not.toContain('Ce que disent les premiers utilisateurs')
    expect(source).not.toContain('TESTIMONIALS')
  })

  it('marks each of the three examples as fictional, in a readable colour', () => {
    expect(html.split(`<p class="text-center text-xs text-slate mt-3">${NOTE}</p>`)).toHaveLength(4)
    expect(html.split(NOTE)).toHaveLength(4)
    expect(html).not.toContain('Exemple de démonstration')
    const at = (s) => html.indexOf(s)
    const notes = [...html.matchAll(new RegExp(NOTE, 'g'))].map(m => m.index)
    expect(at('Nouvelle demande')).toBeLessThan(notes[0])
    expect(notes[0]).toBeLessThan(at('Une demande, les bonnes personnes, classées'))
    expect(at(WHY)).toBeLessThan(notes[1])
    expect(notes[1]).toBeLessThan(at('De votre besoin à la bonne introduction'))
    expect(at('Exemple de brouillon')).toBeLessThan(notes[2])
    expect(notes[2]).toBeLessThan(at('id="beta"'))
  })

  it('shows © 2026 in the footer', () => {
    expect(html).toContain('NetGraph © 2026')
    expect(html).not.toContain('© 2025')
  })

  it('never calls the beta free (pricing not decided)', () => {
    expect(html).not.toMatch(/gratuit/i)
  })
})

describe('#63 — the homepage says what NetGraph does today', () => {
  const ABSENT = [
    'parmi vos contacts et les contacts de vos contacts',
    'à deux contacts près',
    'La bonne personne est souvent à deux contacts de vous.',
    'même à deux contacts de vous',
    'Votre agent relance au bon moment.',
    'NetGraph connaît le rythme de vos échanges',
    'Priorise selon la fréquence de vos échanges',
    'Il choisit la personne la plus proche du chemin et le bon moment',
    'chaque piste reçoit un score selon la force de vos liens',
    'Votre agent ouvre la conversation',
    'Quand une relation refroidit',
    "l'agent vous propose de reprendre contact",
    "Vous l'envoyez en un clic",
    'NetGraph trouve le chemin et prépare la demande.',
    'son nom complet ou son numéro est identique',
    'Les premiers inscrits seront contactés en priorité',
    'Leurs contacts',
    '3 sources · 412 contacts',
    '2e degré',
    '1er degré',
    'vous échangez chaque semaine',
    'vous vous parlez chaque mois',
    'Vous échangez tous les 10 jours en moyenne',
    'Dernier message il y a 5 semaines',
    'Agent NetGraph · suggestion du jour',
    'tu travailles avec Jérôme',
    'Accepterais-tu',
    'Ouvrir dans WhatsApp',
    'Ouvert dans WhatsApp',
    'Découvrir la beta',
    'Accès beta',
    'Jérôme',
    'Youssef',
    'Nordacap',
    'Phosfora',
    'Tamsa',
    'Iléa',
    'Hanane',
    'Karim',
    'Nadia T.',
    'Senior Manager, Audivia',
    "Lance un appel d'offres conseil ce trimestre",
    'Travaille avec des cabinets de conseil',
    'Investit en amorçage dans la fintech',
    'second degré',
    'contacts de vos contacts',
    'Sara peut vous présenter',
    'Contact direct',
    'Chemin trouvé',
    'Modifier',
    'Lever des fonds pour ma startup',
    "Être présenté à quelqu'un chez Phosfora",
    'contact@netgraph.app',
  ]

  it('drops the claims the try-it page does not keep', () => {
    const meta = layoutSource
    for (const phrase of ABSENT) {
      expect(text).not.toContain(phrase)
      expect(source).not.toContain(phrase)
      expect(meta).not.toContain(phrase)
    }
    expect(text).not.toMatch(/\d+\/100/)
    expect(html).not.toContain('ScoreBar')
  })

  it('shows the approved replacement sentences and the metadata', () => {
    for (const phrase of [
      'Dites à NetGraph ce que vous cherchez. Il trouve, parmi les contacts que vous avez importés, les personnes qui peuvent vous aider — et qui peut vous présenter dans une entreprise.',
      'Savoir qui, dans vos contacts, peut vous aider.',
      'NetGraph trouve, parmi les contacts que vous avez importés, qui peut vous aider, et prépare la demande.',
      "Téléphone et LinkedIn aujourd'hui, Instagram et Excel bientôt.",
      'Une mission, un client, un investisseur, une intro. NetGraph trouve qui peut vous aider parmi les contacts que vous avez importés.',
      'Un message préparé, que vous envoyez vous-même.',
      'NetGraph prépare le message. Vous le relisez et vous l’envoyez vous-même.',
      'Un message prêt, que vous envoyez vous-même.',
      'NetGraph prépare un message dans votre ton. Vous le relisez, vous le modifiez, et vous l’envoyez vous-même.',
      'Prépare le message, vous gardez la main',
      "Rien n'est envoyé sans votre accord",
      'Les inscriptions ne sont pas encore ouvertes.',
      `« ${REQUEST} » — chaque piste dit pourquoi cette personne peut vous aider.`,
      'Casablanca, Maroc',
    ]) {
      expect(text).toContain(phrase)
    }
    expect(html).toMatch(/<a[^>]*href="#beta"[\s\S]*?>[\s\S]*Les inscriptions ouvrent bientôt/)
    expect(layoutSource).toContain("description: 'Dites ce que vous cherchez : NetGraph trouve, parmi les contacts que vous avez importés, qui peut vous aider — et qui peut vous le présenter.'")
    expect(layoutSource).toContain("description: 'Trouvez qui peut vous aider parmi vos contacts, et envoyez vous-même le message.'")
  })

  it('shows only Sara as a result, with the why and the draft from match() and draftMessage()', () => {
    expect(text.split('Sara B.')).toHaveLength(4)
    expect(text).toContain('Associée, Quartzia Conseil')
    expect(text).toContain(WHY)
    expect(text).toContain(DRAFT)
    expect(WHY).toBe('Associée chez Quartzia Conseil : son entreprise relève de «\u00A0conseil\u00A0», comme dans votre demande.')
    expect(WHY).toContain('Conseil : son')
    expect(WHY).not.toContain('Conseil\u00A0:')
    expect(DRAFT).toContain('en ce moment\u00A0:')
    expect(DRAFT).toContain('en parler\u00A0?')
    expect(text).toContain('Exemple de brouillon')
    expect(text).toContain("Dans l'essai, vous copiez le message ou vous l'ouvrez dans votre messagerie. Rien n'est envoyé sans votre accord.")
    expect(text).toContain(REQUEST)
    expect(text).toContain('Vos contacts')
    expect(text).not.toContain('Nadia T.')
  })

  it('keeps the closed-signup notice and no signup field', () => {
    expect(html).toContain('id="beta"')
    expect(html).toContain('Nous ne collectons aucune donnée pour l&#x27;instant.')
    expect(html).not.toContain('<form')
  })
})
