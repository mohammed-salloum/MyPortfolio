
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Initialize translations
import './i18n'

// Application
import App from './App'

// Third-party styles
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Global styles
import './index.css'

// Application context
import { PreferencesProvider } from './context/Preferences'

createRoot(
  document.getElementById('root')!,
).render(
  <StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </StrictMode>,
)
