import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MindmapManager from './MindmapManager.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MindmapManager />
  </StrictMode>,
)
