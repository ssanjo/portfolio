import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PruebaAscii } from './PruebaAscii'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PruebaAscii />
  </StrictMode>,
)
