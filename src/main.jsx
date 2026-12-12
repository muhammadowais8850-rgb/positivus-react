import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// each HTML page sets <body data-page="..."> so one bundle can render every page
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App page={document.body.dataset.page} />
  </StrictMode>,
)
