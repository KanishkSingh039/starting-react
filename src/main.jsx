import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Globalstate from './context/index.jsx'

createRoot(document.getElementById('root')).render(
  <Globalstate>
    <App />
  </Globalstate>
  // now here you can see that global provider is rendering under root and app is wrapped under global provider
)
