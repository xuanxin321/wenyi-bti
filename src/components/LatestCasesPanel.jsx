import { Link } from 'react-router-dom'
import { getAuthorById } from '../lib/content.js'
import AuthorName from './AuthorName.jsx'

export default function LatestCasesPanel({ entries = [] }) {
  return (
    <section className="latest-cases-panel">
      <div className="section-heading">
        <span>最新整理</span>
        <small>按最近更新时间排序，方便直接进入最新补录的案例。</small>
      </div>
      <div className="latest-cases-list">
        {entries.map((entry) => {
          const author = getAuthorById(entry.authorId)

          return (
            <Link className="latest-case-item" key={entry.caseId} to={`/case/${entry.caseId}`}>
              <span className="latest-case-label">{entry.updatedAt}</span>
              <strong>{entry.workTitle}</strong>
              {author ? <AuthorName author={author} /> : <span>{entry.authorName}</span>}
            </Link>
          )
        })}
      </div>
    </section>
  )
}
