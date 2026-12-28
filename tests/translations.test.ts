import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { es } from '../data/es.ts'
import { education, jobs, skills } from '../data/experience.ts'
import { projects } from '../data/projects.ts'
import { translate } from '../lib/translate.ts'

/** Every text the site shows: the data files and the t('…') calls */
function visibleTexts() {
  const fromCode = ['pages', 'components'].flatMap((folder) =>
    readdirSync(folder, { recursive: true, encoding: 'utf8' })
      .filter((file) => file.endsWith('.tsx'))
      .flatMap((file) => {
        const code = readFileSync(`${folder}/${file}`, 'utf8')
        return [...code.matchAll(/\bt\(\s*(['"])([\s\S]*?)\1\s*\)/g)].map(
          (match) => match[2]
        )
      })
  )
  const fromProjects = projects.flatMap((project) => [
    project.kind,
    project.summary,
    ...project.details,
    ...project.media.flatMap((item) => [
      item.caption,
      ...(item.type === 'watches'
        ? item.items.flatMap(({ name, text }) => [name, text])
        : item.type === 'phones'
          ? item.items.map(({ alt }) => alt)
          : [item.type === 'image' ? item.alt : item.title])
    ])
  ])
  const fromExperience = [
    ...jobs.flatMap((job) => [job.period, job.place, ...job.highlights]),
    ...skills.map(({ area }) => area),
    ...education.flatMap(({ title, detail }) => [title, detail])
  ]
  return new Set(
    [...fromCode, ...fromProjects, ...fromExperience].filter(
      (text): text is string => Boolean(text)
    )
  )
}

test('every visible text has a Spanish version', () => {
  const missing = [...visibleTexts()].filter((text) => !es[text])
  assert.deepEqual(missing, [])
})

test('the Spanish file has no leftovers from removed texts', () => {
  const used = visibleTexts()
  // Company names, job titles and tools may stay in English
  for (const { company, role } of jobs) used.add(company).add(role)
  for (const { items } of skills) used.add(items)
  assert.deepEqual(
    Object.keys(es).filter((text) => !used.has(text)),
    []
  )
})

test('translates to Spanish and leaves English as it is', () => {
  assert.equal(translate('es', 'About me'), 'Sobre mí')
  assert.equal(translate('en', 'About me'), 'About me')
  assert.equal(translate(undefined, 'About me'), 'About me')
})
