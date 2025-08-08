import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Box from './Box.jsx'
import Box1 from './Box1.jsx'
import Box2 from './Box2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Box />
    <Box1/>
    <Box2/>
  </StrictMode>,
)
