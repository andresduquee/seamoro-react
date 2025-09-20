import React, { useState } from "react";

export default function semaforo({color}) {
    const brillo = (nombre, colorActivo) =>{
        const activo = color === nombre;
        return{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            backgroundColor: activo ? colorActivo : "#ccc",
            border: "2px solid #333",
            display: "flex",
            flexDirection: "row"
        }
    }
  return (
    <>
    <div style={{ backgroundColor: "#222", padding: "20px", borderRadius: "10px" }}>
    <div style={brillo("rojo", "red")} />
    <div style={brillo("amarillo", "yellow")} />
    <div style={brillo("verde", "green")} />
     Color actual: {color}
    </div>
       
</>
      
      
  )
}
