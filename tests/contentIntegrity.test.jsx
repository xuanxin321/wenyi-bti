import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import authorsData from '../src/data/authors.json'
import sourcesData from '../src/data/sources.json'
import * as contentModule from '../src/lib/content.js'

function readProjectCaseEntries() {
  const casesDir = resolve(process.cwd(), 'src/data/cases')

  return readdirSync(casesDir)
    .filter((fileName) => fileName.endsWith('.json'))
    .map((fileName) => {
      const filePath = resolve(casesDir, fileName)
      const data = JSON.parse(readFileSync(filePath, 'utf8'))

      return {
        id: data.id,
        sourceId: data.sourceId,
      }
    })
}

describe('content integrity', () => {
  it('finds duplicate refs, missing files, orphan files, and missing sources', () => {
    const { validateContentGraph } = contentModule

    expect(typeof validateContentGraph).toBe('function')

    const report = validateContentGraph({
      authors: [
        {
          id: 'author-1',
          works: [{ id: 'work-1', cases: ['case-001', 'case-002'] }],
        },
        {
          id: 'author-2',
          works: [{ id: 'work-2', cases: ['case-001'] }],
        },
      ],
      sources: [{ id: 'source-001' }],
      caseEntries: [
        { id: 'case-001', sourceId: 'source-001' },
        { id: 'case-003', sourceId: 'source-404' },
      ],
    })

    expect(report.isClean).toBe(false)
    expect(report.duplicateCaseIds).toEqual(['case-001'])
    expect(report.missingCaseFiles).toEqual(['case-002'])
    expect(report.orphanCaseFiles).toEqual(['case-003'])
    expect(report.missingSourceIds).toEqual(['source-404'])
  })

  it('passes against the current project content graph', () => {
    const { validateContentGraph } = contentModule

    expect(typeof validateContentGraph).toBe('function')

    const report = validateContentGraph({
      authors: authorsData,
      sources: sourcesData,
      caseEntries: readProjectCaseEntries(),
    })

    expect(report).toMatchObject({
      isClean: true,
      duplicateCaseIds: [],
      missingCaseFiles: [],
      orphanCaseFiles: [],
      missingSourceIds: [],
    })
  })
})

describe('author presentation', () => {
  it('formats lifespan without a leading dash when birth year is missing', () => {
    const { formatAuthorLifespan } = contentModule

    expect(typeof formatAuthorLifespan).toBe('function')
    expect(formatAuthorLifespan({ born: null, died: null })).toBe('生年待补')
    expect(formatAuthorLifespan({ born: '1989', died: null })).toBe('1989－至今')
  })
})
