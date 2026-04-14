import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { SiteThemeProvider } from './context/SiteThemeContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SiteThemeProvider>
        <App />
      </SiteThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
