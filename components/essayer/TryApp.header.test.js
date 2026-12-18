import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('./TryApp.js', import.meta.url), 'utf8')

describe('#64 — /essayer header', () => {
  it('says signups open soon and still links to the closed-signup notice', () => {
    expect(source).toContain('href="/#beta"')
    expect(source).toContain('Les inscriptions ouvrent bientôt')
    expect(source).not.toContain('Rejoindre la beta')
  })
})
