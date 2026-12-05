import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.tsx'
import { ProgressProvider } from './hooks/useProgress.ts'
import { SyncProvider } from './hooks/useSync.ts'
import './index.css'

// After a redeploy, an already-open tab may request a lazy chunk whose hashed filename no longer
// exists. Reload once to pick up the new build (guarded so it can't loop). Progress is in
// localStorage and is unaffected. See CLAUDE.md §6.15.
window.addEventListener('vite:preloadError', (event) => {
  const KEY = 'cst-reloaded-at'
  const last = Number(sessionStorage.getItem(KEY) ?? 0)
  if (Date.now() - last > 30_000) {
    sessionStorage.setItem(KEY, String(Date.now()))
    event.preventDefault()
    window.location.reload()
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <ProgressProvider>
        <SyncProvider>
          <App />
        </SyncProvider>
      </ProgressProvider>
    </HashRouter>
  </StrictMode>,
)
