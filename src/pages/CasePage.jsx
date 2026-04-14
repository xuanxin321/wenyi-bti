import { Breadcrumb, Button, Spin } from 'antd'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import AuthorName from '../components/AuthorName.jsx'
import ComparisonView from '../components/ComparisonView.jsx'
import PageHero from '../components/PageHero.jsx'
import { getAuthorById, getCaseMeta, loadCaseData, sourceMap } from '../lib/content.js'

export default function CasePage() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [caseState, setCaseState] = useState({ caseId, status: 'loading', data: null })
  const meta = getCaseMeta(caseId)
  const author = meta ? getAuthorById(meta.authorId) : null
  const work = author?.works.find((item) => item.id === meta?.workId) ?? null

  useEffect(() => {
    let cancelled = false

    loadCaseData(caseId)
      .then((data) => {
        if (!cancelled) {
          setCaseState({ caseId, status: 'ready', data })
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCaseState({ caseId, status: 'missing', data: null })
        }
      })

    return () => {
      cancelled = true
    }
  }, [caseId])

  if (caseState.caseId !== caseId || caseState.status === 'loading') {
    return (
      <div className="page-wrap case-loading">
        <Spin size="large" />
      </div>
    )
  }

  if (caseState.status === 'missing' || !meta || !author || !work) {
    return <div className="page-wrap empty-state">找不到这组案例。</div>
  }

  const currentIndex = work.cases.indexOf(caseId)
  const prevCaseId = currentIndex > 0 ? work.cases[currentIndex - 1] : null
  const nextCaseId = currentIndex < work.cases.length - 1 ? work.cases[currentIndex + 1] : null

  return (
    <div className="page-wrap">
      <Breadcrumb
        className="page-breadcrumb"
        items={[
          { title: <Link to="/">首页</Link> },
          { title: <AuthorName author={author} to={`/author/${author.id}`} /> },
          { title: `《${work.title}》` },
        ]}
      />

      <PageHero
        kicker={
          <>
            <AuthorName author={author} className="page-hero-kicker-author" />
            <span> · {work.year}</span>
          </>
        }
        title={`《${work.title}》`}
        description={`案例编号 ${meta.caseId}。这里把几组文本并置展开，便于细看句法、意象与节奏之间的异曲同工之妙。`}
      />

      <ComparisonView caseData={caseState.data} sourcesMap={sourceMap} workTitle={work.title} />

      <section className="case-footer-bar">
        <div>
          <span className="detail-label">最近整理</span>
          <strong>{meta.updatedAt || author.updatedAt}</strong>
        </div>
        <div>
          <span className="detail-label">同作品案例</span>
          <strong>
            {currentIndex + 1} / {work.cases.length}
          </strong>
        </div>
      </section>

      {work.cases.length > 1 ? (
        <div className="case-pagination">
          <Button disabled={!prevCaseId} onClick={() => prevCaseId && navigate(`/case/${prevCaseId}`)}>
            上一组
          </Button>
          <Button disabled={!nextCaseId} onClick={() => nextCaseId && navigate(`/case/${nextCaseId}`)}>
            下一组
          </Button>
        </div>
      ) : null}
    </div>
  )
}
