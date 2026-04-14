import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { validateContentGraph } from '../src/lib/contentIntegrity.js'

function readJson(filePath) {
  return JSON.parse(readFileSync(filePath, 'utf8'))
}

function loadProjectContent(rootDir) {
  const authors = readJson(resolve(rootDir, 'src/data/authors.json'))
  const sources = readJson(resolve(rootDir, 'src/data/sources.json'))
  const casesDir = resolve(rootDir, 'src/data/cases')
  const caseEntries = readdirSync(casesDir)
    .filter((fileName) => fileName.endsWith('.json'))
    .map((fileName) => readJson(resolve(casesDir, fileName)))
    .map(({ id, sourceId }) => ({ id, sourceId }))

  return { authors, sources, caseEntries }
}

function printSection(title, values) {
  if (values.length === 0) return

  console.error(`${title}:`)
  values.forEach((value) => console.error(`- ${value}`))
}

const projectRoot = resolve(import.meta.dirname, '..')
const report = validateContentGraph(loadProjectContent(projectRoot))

console.log(
  `Checked ${report.referencedCaseCount} case refs, ${report.caseFileCount} case files, ${report.sourceCount} sources.`,
)

if (report.isClean) {
  console.log('Content graph is clean.')
  process.exit(0)
}

printSection('Duplicate case ids', report.duplicateCaseIds)
printSection('Missing case files', report.missingCaseFiles)
printSection('Orphan case files', report.orphanCaseFiles)
printSection('Missing source ids', report.missingSourceIds)
process.exit(1)
