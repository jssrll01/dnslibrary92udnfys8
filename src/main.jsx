import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { registerSW } from 'virtual:pwa-register'
import { lockdown } from './utils/lockdown.js'
import { AppProvider } from './store/AppContext.jsx'
import App from './App.jsx'
import './styles/lock.css'
import './styles/global.css'
import './styles/anim.css'

lockdown()
registerSW({ immediate: true })
createRoot(document.getElementById('root')).render(
  <BrowserRouter><AppProvider><App /></AppProvider></BrowserRouter>
)
