import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Health from './Health.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Health />
  </StrictMode>,
)
