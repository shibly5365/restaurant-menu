import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#f5f5f5',
            border: '1px solid rgba(201,168,76,0.3)',
            fontFamily: 'Raleway, sans-serif',
          },
          success: { iconTheme: { primary: '#c9a84c', secondary: '#000' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
