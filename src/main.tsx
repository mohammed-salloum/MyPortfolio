
import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'

// i18n
import './i18n'

// Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

// Global CSS
import './index.css'

// Context
import { PreferencesProvider } from './context/Preferences'

ReactDOM.createRoot(
  document.getElementById('root')!,
).render(
  <React.StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </React.StrictMode>,
)
