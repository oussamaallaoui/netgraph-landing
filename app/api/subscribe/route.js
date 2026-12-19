import { NextResponse } from 'next/server'
import { MAX_BODY_BYTES } from '../../../lib/subscribe.js'

// Beta signup closed (#62). POST only: there is no GET handler, so Next.js answers 405 to
// GET/HEAD/PUT/… and nobody can read a list through the API.
//
// Signups are not open. The landing page says nothing is collected, so this route stores
// nothing and reads nothing. Every POST whose body is within the size limit gets the same
// 403 and the same body. The address is not read. The storage code from #11 stays in the
// repo, unused, so a later reopening does not rewrite it.
//
// Nothing about a caller is logged.

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const CLOSED = { error: 'Les inscriptions ne sont pas encore ouvertes.' }
const invalidRequest = () => NextResponse.json({ error: 'Requête invalide' }, { status: 400 })
const closed = () => NextResponse.json(CLOSED, { status: 403 })

async function bodyTooLarge(req) {
  const declared = Number(req.headers.get('content-length'))
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return true

  let text
  try {
    text = await req.text()
  } catch {
    return false
  }
  return Buffer.byteLength(text, 'utf8') > MAX_BODY_BYTES
}

export async function POST(req) {
  if (await bodyTooLarge(req)) return invalidRequest()
  return closed()
}
