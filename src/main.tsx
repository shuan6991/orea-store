import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BisuteriaProvider } from './context/BisuteriaContext.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BisuteriaProvider>
      <App />
    </BisuteriaProvider>
  </StrictMode>,
)
