import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Home from './Pages/home/Home.jsx'
// import About from './Pages/about/about.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Home /> */}
    {/* <About /> */}
  </StrictMode>,
)
