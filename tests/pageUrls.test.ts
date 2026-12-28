import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pageUrls } from '../lib/pageUrls.ts'

test('gives the address of a page in both languages', () => {
  assert.deepEqual(pageUrls('https://x.com', '/portfolio/novum'), {
    en: 'https://x.com/portfolio/novum',
    es: 'https://x.com/es/portfolio/novum'
  })
})

test('the home page has no trailing slash', () => {
  assert.deepEqual(pageUrls('https://x.com', '/'), {
    en: 'https://x.com',
    es: 'https://x.com/es'
  })
})

test('ignores the query and the hash', () => {
  assert.equal(
    pageUrls('https://x.com', '/about?a=1#b').en,
    'https://x.com/about'
  )
  assert.equal(pageUrls('https://x.com', '/#b').es, 'https://x.com/es')
})
