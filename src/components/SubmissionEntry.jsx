import { Button, Tag } from 'antd'
import { Link } from 'react-router-dom'
import { useSiteTheme } from '../context/SiteThemeContext.jsx'

export default function SubmissionEntry({ compact = false }) {
  const { settings } = useSiteTheme()
  const isPending = settings.submission.status === '待开发'

  return (
    <section className={`submission-entry${compact ? ' compact' : ''}`}>
      <div>
        <p className="submission-entry-kicker">{settings.navigation.submissionLabel}</p>
        <h3>{settings.submission.title}</h3>
        <p>{settings.submission.description}</p>
      </div>
      <div className="submission-entry-actions">
        <Tag color="default" className="submission-entry-tag">
          {settings.submission.status}
        </Tag>
        {isPending ? (
          <Button type="primary" disabled>
            待开发
          </Button>
        ) : (
          <Button type="primary">
            <Link to="/report">查看留言说明</Link>
          </Button>
        )}
      </div>
    </section>
  )
}
