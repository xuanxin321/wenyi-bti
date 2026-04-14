import { Breadcrumb, Tag } from 'antd'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AuthorName from '../components/AuthorName.jsx'
import AuthorPoster from '../components/AuthorPoster.jsx'
import PageHero from '../components/PageHero.jsx'
import { formatAuthorLifespan } from '../lib/authorPresentation.js'
import { getAuthorById } from '../lib/content.js'

export default function AuthorPage() {
  const { authorId } = useParams()
  const navigate = useNavigate()
  const author = getAuthorById(authorId)

  if (!author) {
    return <div className="page-wrap empty-state">找不到这位作家。</div>
  }

  const lifespan = formatAuthorLifespan(author)
  const openCase = (caseId) => navigate(`/case/${caseId}`)

  return (
    <div className="page-wrap">
      <Breadcrumb
        className="page-breadcrumb"
        items={[
          { title: <Link to="/">首页</Link> },
          { title: <AuthorName author={author} /> },
        ]}
      />

      <PageHero
        kicker={author.profileTag}
        title={<AuthorName author={author} className="page-hero-author-name" />}
        description={author.bio}
        aside={<AuthorPoster author={author} />}
      />

      <section className="author-summary">
        <div>
          <span className="detail-label">生卒</span>
          <strong>{lifespan}</strong>
        </div>
        <div>
          <span className="detail-label">类型</span>
          <strong>{author.region}</strong>
        </div>
        <div>
          <span className="detail-label">最近更新</span>
          <strong>{author.latestUpdate || author.updatedAt}</strong>
        </div>
      </section>

      <div className="tag-row">
        {author.achievements.map((achievement) => (
          <Tag key={achievement} className="soft-tag">
            {achievement}
          </Tag>
        ))}
      </div>

      <section className="section-heading">
        <span>作品档案</span>
        <small>从这些作品进入，可以继续查看更具体的并读片段与文本呼应</small>
      </section>

      <div className="work-list">
        {author.works.map((work) => (
          <article
            className="work-item"
            key={work.id}
            onClick={() => openCase(work.cases[0])}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') openCase(work.cases[0])
            }}
            role="button"
            tabIndex={0}
          >
            <div className="work-item-head">
              <div>
                <h3>《{work.title}》</h3>
                <p>{work.readerBio}</p>
              </div>
              <div className="work-item-side">
                <strong>{work.year}</strong>
                <span>{work.cases.length} 组案例</span>
              </div>
            </div>
            <div className="work-item-foot">
              <span>最近整理：{work.updatedAt || author.updatedAt}</span>
              <span>进入案例详情</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
