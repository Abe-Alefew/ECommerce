import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import NavBar from './components/layout/NavBar.tsx'
import { ThemeProvider } from './context/ThemeContext.tsx'
import { CartProvider } from './context/CartContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <ThemeProvider>
      <CartProvider>
        <NavBar/>
      <App />
      </CartProvider>
      
    </ThemeProvider>
    
    </BrowserRouter>
    
  </StrictMode>,
)
