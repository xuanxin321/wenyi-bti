import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { Route, Routes } from 'react-router-dom'
import 'antd/dist/reset.css'
import SiteShell from './components/SiteShell.jsx'
import { useSiteTheme } from './context/SiteThemeContext.jsx'
import AuthorPage from './pages/AuthorPage.jsx'
import CasePage from './pages/CasePage.jsx'
import HomePage from './pages/HomePage.jsx'
import ReportPage from './pages/ReportPage.jsx'
import StudioPage from './pages/StudioPage.jsx'

function App() {
  const { settings } = useSiteTheme()

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        token: {
          colorPrimary: settings.theme.accent,
          colorBgBase: settings.theme.paper,
          colorTextBase: settings.theme.ink,
          fontFamily: settings.typography.body,
          borderRadius: 18,
        },
      }}
    >
      <Routes>
        <Route element={<SiteShell />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/author/:authorId" element={<AuthorPage />} />
          <Route path="/case/:caseId" element={<CasePage />} />
          <Route path="/report" element={<ReportPage />} />
          <Route path="/studio" element={<StudioPage />} />
        </Route>
      </Routes>
    </ConfigProvider>
  )
}

export default App
