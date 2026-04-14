import AuthorName from './AuthorName.jsx'

export default function AuthorPoster({ author, compact = false }) {
  return (
    <div className={`author-poster${compact ? ' compact' : ''}`}>
      <div className="author-poster-head">
        <span className="author-poster-code">{author.catalogCode || author.id}</span>
        <span className="author-poster-tag">{author.profileTag || '作者档案'}</span>
      </div>
      <AuthorName author={author} as="div" className="author-poster-name" />
      <div className="author-poster-meta">
        <span>{author.workCount} 部作品</span>
        <span>{author.caseCount} 组案例</span>
      </div>
    </div>
  )
}
