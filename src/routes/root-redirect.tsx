import { useEffect } from 'react'
import { usePreferences } from '../context/PreferencesContext'

function RootRedirect(): null {
  const { preferences } = usePreferences()

  useEffect(() => {
    window.location.replace(`/${preferences.locale}/`)
  }, [preferences.locale])

  return null
}

export default RootRedirect