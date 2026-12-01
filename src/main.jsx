import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './components/galaxy/NightSky.css'
import App from './App.jsx'
import { initSky } from './config/skyMode.js'

initSky()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
