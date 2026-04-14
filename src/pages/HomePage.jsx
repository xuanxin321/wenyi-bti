import { Col, Row, Statistic } from 'antd'
import AuthorCard from '../components/AuthorCard.jsx'
import PageHero from '../components/PageHero.jsx'
import { useSiteTheme } from '../context/SiteThemeContext.jsx'
import { authorDirectory, siteStats } from '../lib/content.js'

function HeroStats() {
  return (
    <div className="hero-stats">
      <Statistic title="作家" value={siteStats.authors} />
      <Statistic title="作品" value={siteStats.works} />
      <Statistic title="案例" value={siteStats.cases} />
      <Statistic title="并读作者" value={siteStats.sources} />
    </div>
  )
}

export default function HomePage() {
  const { settings } = useSiteTheme()

  return (
    <div className="page-wrap home-page">
      <PageHero
        kicker={settings.home.kicker}
        title={settings.home.title}
        description={settings.home.summary}
        aside={<HeroStats />}
      />

      <section className="home-author-section">
        <div className="section-heading">
          <span>作家目录</span>
          <small>从作者与作品进入，顺着一组组并读片段查看其中的回声与转折。</small>
        </div>
        <Row gutter={[28, 28]}>
          {authorDirectory.map((author) => (
            <Col xs={24} md={12} xl={12} key={author.id}>
              <AuthorCard author={author} />
            </Col>
          ))}
        </Row>
      </section>
    </div>
  )
}
