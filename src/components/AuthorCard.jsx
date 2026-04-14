import { useNavigate } from 'react-router-dom'
import AuthorName from './AuthorName.jsx'
import AuthorPoster from './AuthorPoster.jsx'

export default function AuthorCard({ author }) {
  const navigate = useNavigate()
  const openAuthor = () => navigate(`/author/${author.id}`)

  return (
    <article
      className="author-card"
      onClick={openAuthor}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') openAuthor()
      }}
      role="button"
      tabIndex={0}
    >
      <AuthorPoster author={author} compact />
      <div className="author-card-body">
        <div className="author-card-line">
          <AuthorName author={author} as="strong" className="author-card-name" />
          <span>{author.region}</span>
        </div>
        <p>{author.bio}</p>
        <div className="author-card-meta">
          <span>{author.workCount} 部作品</span>
          <span>{author.caseCount} 组案例</span>
          <span>{author.latestUpdate || '持续整理中'}</span>
        </div>
      </div>
    </article>
  )
}
