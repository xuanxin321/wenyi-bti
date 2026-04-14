import { Layout } from 'antd'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useSiteTheme } from '../context/SiteThemeContext.jsx'

const { Header, Content } = Layout

export default function SiteShell() {
  const { settings } = useSiteTheme()

  return (
    <Layout className="site-shell">
      <Header className="site-topbar">
        <div className="site-brand">
          <Link to="/" className="site-brand-link">
            <span className="site-brand-kicker">{settings.home.kicker}</span>
            <strong className="site-brand-title">{settings.home.title}</strong>
          </Link>
        </div>

        <nav className="site-nav">
          <NavLink className="site-nav-link" to="/">
            {settings.navigation.homeLabel}
          </NavLink>
          <NavLink className="site-nav-link" to="/report">
            {settings.navigation.submissionLabel}
          </NavLink>
        </nav>
      </Header>

      <Content className="site-content">
        <Outlet />
      </Content>
    </Layout>
  )
}
