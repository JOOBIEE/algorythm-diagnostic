import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/aldrich'
import '@fontsource-variable/inter'
import '@fontsource/ibm-plex-mono'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)