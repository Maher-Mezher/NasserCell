import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/alexandria'
import './styles/variables.css'
import './styles/global.css'
import App from './App.jsx'
import LanguageProvider from './i18n/LanguageProvider.jsx'
import { openPreferredLanguage } from './i18n/preferredLanguage.js'

openPreferredLanguage()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
