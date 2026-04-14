import { describe, expect, it } from 'vitest'
import { buildAuthorDirectory, buildCaseIndex, getLatestCaseEntries, buildSourceMap } from '../src/lib/content.js'

const authors = [
  {
    id: 'author-001',
    name: '作家甲',
    updatedAt: '2026-04-10',
    works: [
      {
        id: 'work-001',
        title: '作品一',
        year: '2005',
        updatedAt: '2026-04-09',
        cases: ['case-001', 'case-002'],
      },
    ],
  },
  {
    id: 'author-002',
    name: '作家乙',
    updatedAt: '2026-04-11',
    works: [
      {
        id: 'work-010',
        title: '作品十',
        year: '2014',
        updatedAt: '2026-04-11',
        cases: ['case-010'],
      },
    ],
  },
]

const sources = [
  { id: 'source-001', name: '来源甲' },
  { id: 'source-002', name: '来源乙' },
]

describe('content helpers', () => {
  it('builds author directory with derived totals', () => {
    const directory = buildAuthorDirectory(authors)

    expect(directory[0].workCount).toBe(1)
    expect(directory[0].caseCount).toBe(2)
    expect(directory[1].caseCount).toBe(1)
  })

  it('builds case index from author/work relationships', () => {
    const caseIndex = buildCaseIndex(authors)

    expect(caseIndex['case-001'].authorId).toBe('author-001')
    expect(caseIndex['case-001'].workTitle).toBe('作品一')
    expect(caseIndex['case-010'].authorName).toBe('作家乙')
  })

  it('returns latest case entries sorted by update time', () => {
    const latest = getLatestCaseEntries(authors, 2)

    expect(latest).toHaveLength(2)
    expect(latest[0].authorName).toBe('作家乙')
    expect(latest[1].caseId).toBe('case-001')
  })

  it('creates a direct source map', () => {
    const sourceMap = buildSourceMap(sources)

    expect(sourceMap['source-001'].name).toBe('来源甲')
    expect(sourceMap['source-002'].id).toBe('source-002')
  })
})
