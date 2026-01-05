import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CV_Maker from './CV_Maker.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CV_Maker />
  </StrictMode>,
)
