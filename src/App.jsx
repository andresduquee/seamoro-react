import React, { useState } from 'react'
import Semaforo from './components/semaforo'
import './App.css'



function App() {
const [color, darColor] = useState("rojo")
  return (
    <>
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Semaforo CIAF</h1>

      <Semaforo color={color} />

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => darColor("rojo")}>Rojo</button>
        <button onClick={() => darColor("amarillo")}>Amarillo</button>
        <button onClick={() => darColor("verde")}>Verde</button>
      </div>
    </div>
    
    </>
  )
}

export default App
