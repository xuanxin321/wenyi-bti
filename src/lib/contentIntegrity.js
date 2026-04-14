function sortedUnique(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))
}

export function validateContentGraph({ authors, sources, caseEntries }) {
  const referencedCaseIds = authors.flatMap((author) =>
    author.works.flatMap((work) => work.cases.map((caseId) => caseId)),
  )

  const caseIdCounts = referencedCaseIds.reduce((counts, caseId) => {
    counts[caseId] = (counts[caseId] ?? 0) + 1
    return counts
  }, {})

  const caseEntryIds = caseEntries.map((entry) => entry.id)
  const caseEntryIdSet = new Set(caseEntryIds)
  const sourceIdSet = new Set(sources.map((source) => source.id))

  const duplicateCaseIds = Object.entries(caseIdCounts)
    .filter(([, count]) => count > 1)
    .map(([caseId]) => caseId)
    .sort((a, b) => a.localeCompare(b))

  const missingCaseFiles = sortedUnique(referencedCaseIds.filter((caseId) => !caseEntryIdSet.has(caseId)))
  const orphanCaseFiles = sortedUnique(caseEntryIds.filter((caseId) => !caseIdCounts[caseId]))
  const missingSourceIds = sortedUnique(
    caseEntries
      .map((entry) => entry.sourceId)
      .filter((sourceId) => sourceId && !sourceIdSet.has(sourceId)),
  )

  return {
    isClean:
      duplicateCaseIds.length === 0 &&
      missingCaseFiles.length === 0 &&
      orphanCaseFiles.length === 0 &&
      missingSourceIds.length === 0,
    referencedCaseCount: referencedCaseIds.length,
    caseFileCount: caseEntries.length,
    sourceCount: sources.length,
    duplicateCaseIds,
    missingCaseFiles,
    orphanCaseFiles,
    missingSourceIds,
  }
}
