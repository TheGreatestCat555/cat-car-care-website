import App from '../App'
import { LabPage } from '../lab/LabPage'

function normalizePath(pathname: string) {
  const normalized = pathname.replace(/\/+$/, '')
  return normalized || '/'
}

export function AppRouter() {
  const path = normalizePath(window.location.pathname)

  if (path === '/lab') {
    return <LabPage />
  }

  return <App />
}
