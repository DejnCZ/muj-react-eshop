import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// Importujeme našeho poskytovatele košíku
import { CartProvider } from './context/CartContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Obalíme celou aplikaci, aby všichni viděli na košík */}
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>,
)