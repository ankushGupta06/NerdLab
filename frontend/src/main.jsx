import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// theme first, so Tailwind utilities (hidden, lg:hidden, …) can override component classes
import './styles/theme.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
