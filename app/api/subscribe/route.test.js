import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createMemoryRedis } from '../../../lib/memoryRedis.js'

// #62: signups are closed. The route must not write, even when a store is available.
// Fake addresses only (@netgraph.test).
const store = { redis: null }

vi.mock('../../../lib/redis.js', async (importOriginal) => {
  const actual = await importOriginal()
  return {
    ...actual,
    getRedis: vi.fn(() => store.redis),
  }
})

const route = await import('./route.js')
const { getRedis } = await import('../../../lib/redis.js')

const URL = 'http://localhost:3000/api/subscribe'
const METHODS = ['log', 'info', 'warn', 'error', 'debug', 'trace']
let spies

function post(body, headers = { 'content-type': 'application/json' }) {
  return route.POST(new Request(URL, { method: 'POST', headers, body }))
}

const allConsoleArgs = () => spies.flatMap(s => s.mock.calls.flat())

function expectNothingLoggedAbout(...needles) {
  const logged = allConsoleArgs().map(a => (typeof a === 'string' ? a : JSON.stringify(a) ?? String(a)))
  for (const needle of needles) {
    for (const line of logged) expect(line).not.toContain(needle)
  }
}

async function observe(res) {
  return { status: res.status, headers: [...res.headers], body: await res.text() }
}

beforeEach(() => {
  store.redis = createMemoryRedis()
  getRedis.mockClear()
  spies = METHODS.map(m => vi.spyOn(console, m).mockImplementation(() => {}))
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('GET /api/subscribe and other methods', () => {
  it('exports no GET handler (Next.js answers 405 to GET and HEAD)', () => {
    expect(route.GET).toBeUndefined()
    expect(route.HEAD).toBeUndefined()
    expect(route.PUT).toBeUndefined()
    expect(route.DELETE).toBeUndefined()
    expect(route.PATCH).toBeUndefined()
  })

  it('runs on Node.js, never statically', () => {
    expect(route.dynamic).toBe('force-dynamic')
    expect(route.runtime).toBe('nodejs')
  })
})

describe('POST /api/subscribe while signups are closed', () => {
  const CLOSED = '{"error":"Les inscriptions ne sont pas encore ouvertes."}'

  it('refuses a fake signup, writes nothing, and does not open the store', async () => {
    const res = await post(JSON.stringify({ email: 'test+qa1@netgraph.test' }))
    expect(res.status).toBe(403)
    expect(await res.text()).toBe(CLOSED)
    expect(store.redis.dump().size).toBe(0)
    expect(getRedis).not.toHaveBeenCalled()
    expect(spies.reduce((n, s) => n + s.mock.calls.length, 0)).toBe(0)
  })

  it('gives the same 403 for an invalid email, and does not say the email is invalid', async () => {
    const res = await post(JSON.stringify({ email: 'pas-un-email' }))
    expect(res.status).toBe(403)
    expect(await res.text()).toBe(CLOSED)
    expect(store.redis.dump().size).toBe(0)
    expectNothingLoggedAbout('pas-un-email')
  })

  it('gives the same response to every caller under the size limit', async () => {
    const first = await observe(await post(JSON.stringify({ email: 'test+qa1@netgraph.test', name: 'Sara Démo' })))
    const second = await observe(await post('not json test+qa1@netgraph.test'))
    expect(second).toEqual(first)
    expect(first).toMatchObject({ status: 403, body: CLOSED })
    expect(first.headers.map(([name]) => name)).not.toContain('set-cookie')
    expectNothingLoggedAbout('netgraph.test', 'Sara')
  })

  it('returns 400 for a body over 10 KB, writes nothing, and logs nothing from the body', async () => {
    const res = await post(JSON.stringify({ email: 'test+qa1@netgraph.test', name: 'x'.repeat(20 * 1024) }))
    expect(res.status).toBe(400)
    expect(await res.json()).toEqual({ error: 'Requête invalide' })
    expect(store.redis.dump().size).toBe(0)
    expectNothingLoggedAbout('netgraph.test')
  })

  it('returns 400 when the declared Content-Length is over 10 KB', async () => {
    const res = await post(JSON.stringify({ email: 'test+qa1@netgraph.test' }), {
      'content-type': 'application/json',
      'content-length': String(11 * 1024),
    })
    expect(res.status).toBe(400)
    expect(await res.json()).toEqual({ error: 'Requête invalide' })
    expect(getRedis).not.toHaveBeenCalled()
  })

  it('refuses a body of exactly 10 KB and rejects one byte more', async () => {
    const exact = await post('a'.repeat(10 * 1024))
    expect(exact.status).toBe(403)
    expect(await exact.text()).toBe(CLOSED)
    const over = await post('a'.repeat(10 * 1024 + 1))
    expect(over.status).toBe(400)
    expect(await over.json()).toEqual({ error: 'Requête invalide' })
    expect(store.redis.dump().size).toBe(0)
    expect(getRedis).not.toHaveBeenCalled()
  })
})
