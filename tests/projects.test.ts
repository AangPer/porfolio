import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { nextProject, projects } from '../data/projects.ts'
import { projectIndexAt } from '../lib/projectIndexAt.ts'

test('shows the project whose screen is closest to the scroll position', () => {
  assert.equal(projectIndexAt(0, 900, 6), 0)
  assert.equal(projectIndexAt(400, 900, 6), 0)
  assert.equal(projectIndexAt(500, 900, 6), 1)
  assert.equal(projectIndexAt(4500, 900, 6), 5)
})

test('stays on the first or last project when the page overscrolls', () => {
  assert.equal(projectIndexAt(-120, 900, 6), 0)
  assert.equal(projectIndexAt(9000, 900, 6), 5)
})

test('falls back to the first project when the viewport has no height', () => {
  assert.equal(projectIndexAt(0, 0, 6), 0)
})

test('every project has its own address and files that exist', () => {
  assert.equal(new Set(projects.map(({ slug }) => slug)).size, projects.length)
  for (const { slug, stage, media } of projects) {
    assert.ok(stage.length > 1, `${slug} needs more than one stage layer`)
    const files = [
      ...stage.flatMap(({ src, poster }) => [src, poster]),
      ...media.flatMap((m) => {
        if (m.type === 'image') return [m.src]
        if (m.type === 'video') return [m.src, m.poster]
        if (m.type === 'watches' || m.type === 'clips')
          return m.items.flatMap(({ src, poster }) => [src, poster])
        return m.type === 'phones' || m.type === 'keyboards'
          ? m.items.map(({ src }) => src)
          : []
      })
    ]
    for (const file of files) {
      assert.ok(!file || existsSync(`public${file}`), `missing ${file}`)
    }
  }
})

test('the last project leads back to the first', () => {
  assert.equal(nextProject(projects[0].slug), projects[1])
  assert.equal(nextProject(projects.at(-1)!.slug), projects[0])
})
