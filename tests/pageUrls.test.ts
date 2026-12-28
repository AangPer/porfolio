import assert from 'node:assert/strict'
import { test } from 'node:test'
import { localeOf, localePath, pageUrls } from '../lib/pageUrls.ts'

test('Spanish pages are the ones under /es', () => {
  assert.equal(localeOf('/es'), 'es')
  assert.equal(localeOf('/es/portfolio/[slug]'), 'es')
  assert.equal(localeOf('/'), 'en')
  assert.equal(localeOf('/especial'), 'en')
})

test('moves a path to either language, whichever it was in', () => {
  assert.equal(localePath('es', '/about/'), '/es/about/')
  assert.equal(localePath('es', '/es/about/'), '/es/about/')
  assert.equal(localePath('en', '/es/about/'), '/about/')
  assert.equal(localePath('es', '/'), '/es')
  assert.equal(localePath('en', '/es'), '/')
  assert.equal(localePath('es', '/portfolio#novum'), '/es/portfolio#novum')
})

test('gives the public address of a page in both languages', () => {
  const novum = {
    en: 'https://x.com/portfolio/novum/',
    es: 'https://x.com/es/portfolio/novum/'
  }
  assert.deepEqual(pageUrls('https://x.com', '/portfolio/novum'), novum)
  assert.deepEqual(pageUrls('https://x.com', '/es/portfolio/novum/'), novum)
  assert.deepEqual(pageUrls('https://x.com/site', '/'), {
    en: 'https://x.com/site/',
    es: 'https://x.com/site/es/'
  })
})

test('ignores the query and the hash', () => {
  assert.equal(
    pageUrls('https://x.com', '/about?a=1#b').en,
    'https://x.com/about/'
  )
  assert.equal(pageUrls('https://x.com', '/#b').es, 'https://x.com/es/')
})
