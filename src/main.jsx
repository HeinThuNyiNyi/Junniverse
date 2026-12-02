import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './components/galaxy/NightSky.css'
import App from './App.jsx'
import { initSky } from './config/skyMode.js'

initSky()

// After a new deploy, a tab that was already open may ask for page
// files that no longer exist, leaving a black screen. Reload once
// to pick up the new version (guarded so it can never loop).
window.addEventListener('vite:preloadError', (event) => {
  const key = 'junniverse-reloaded-at'
  let last = 0
  try { last = Number(sessionStorage.getItem(key)) || 0 } catch { /* storage blocked */ }
  if (Date.now() - last < 30000) return
  try { sessionStorage.setItem(key, String(Date.now())) } catch { /* storage blocked */ }
  event.preventDefault()
  window.location.reload()
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
