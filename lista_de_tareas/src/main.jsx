// import { StrictMode } from 'react' reenderiza dos veces la app para buscar bugs
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  
    <App />  
  
)
