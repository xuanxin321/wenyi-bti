import authorsData from '../data/authors.json'
import sourcesData from '../data/sources.json'
export { formatAuthorLifespan } from './authorPresentation.js'
export { validateContentGraph } from './contentIntegrity.js'

export function buildSourceMap(sources) {
  return Object.fromEntries(sources.map((source) => [source.id, source]))
}

export function buildAuthorDirectory(authors) {
  return authors.map((author) => {
    const works = author.works.map((work) => ({
      ...work,
      readerBio: buildWorkReaderBio(work),
    }))
    const workCount = works.length
    const caseCount = works.reduce((sum, work) => sum + work.cases.length, 0)
    const latestUpdate = works
      .map((work) => work.updatedAt || author.updatedAt)
      .filter(Boolean)
      .sort((a, b) => b.localeCompare(a))[0]

    return {
      ...author,
      works,
      workCount,
      caseCount,
      latestUpdate,
    }
  })
}

function buildWorkReaderBio(work) {
  const yearText = work.year && !String(work.year).includes('待补') ? `，首发时间为 ${work.year}` : ''
  return `这一页收录了 ${work.cases.length} 组并读片段${yearText}，方便沿着同一作品细看不同文本之间的回声与变化。`
}

export function buildCaseIndex(authors) {
  return authors.reduce((index, author) => {
    author.works.forEach((work) => {
      work.cases.forEach((caseId) => {
        index[caseId] = {
          caseId,
          authorId: author.id,
          authorName: author.name,
          workId: work.id,
          workTitle: work.title,
          workYear: work.year,
          updatedAt: work.updatedAt || author.updatedAt || null,
        }
      })
    })
    return index
  }, {})
}

export function getLatestCaseEntries(authors, limit = 4) {
  return authors
    .flatMap((author) =>
      author.works.flatMap((work) =>
        work.cases.map((caseId) => ({
          caseId,
          authorId: author.id,
          authorName: author.name,
          workId: work.id,
          workTitle: work.title,
          updatedAt: work.updatedAt || author.updatedAt || '',
        })),
      ),
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt) || a.caseId.localeCompare(b.caseId))
    .slice(0, limit)
}

export async function loadCaseData(caseId) {
  const mod = await import(`../data/cases/${caseId}.json`)
  return mod.default
}

export const authorDirectory = buildAuthorDirectory(authorsData)
export const sourceMap = buildSourceMap(sourcesData)
export const caseIndex = buildCaseIndex(authorsData)
export const latestCaseEntries = getLatestCaseEntries(authorsData, 5)

export const siteStats = {
  authors: authorDirectory.length,
  works: authorDirectory.reduce((sum, author) => sum + author.workCount, 0),
  cases: authorDirectory.reduce((sum, author) => sum + author.caseCount, 0),
  sources: sourcesData.length,
}

export function getAuthorById(authorId) {
  return authorDirectory.find((author) => author.id === authorId) ?? null
}

export function getCaseMeta(caseId) {
  return caseIndex[caseId] ?? null
}

export function getWorksByAuthor(authorId) {
  return getAuthorById(authorId)?.works ?? []
}
