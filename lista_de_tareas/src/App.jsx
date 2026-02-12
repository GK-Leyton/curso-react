import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return ( //lo que retorna es jsx no es html
    <>
      <h1 className='titulo'>Curso de React</h1>
    </>
  )
}

export default App
