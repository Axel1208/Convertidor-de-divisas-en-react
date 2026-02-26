import { useEffect, useState } from "react"


const App = ()=>{
  const [divisas,setDivisas] = useState ([])

  useEffect(() =>{
    consultar()
    alert ("se cambia al renderizar o al cambiar el valor de divisas")
    console.log(divisas)
  },[
    
  ])

  const consultar = async ()=>{
    let url = "https://co.dolarapi.com/v1/cotizaciones"
    const resultado = await fetch(url)
    return resultado.json()
  }
  return (
    <>
      <div class="contenedor">
        <h1>Convertir desde COP</h1>
        <input type="number" id="valor" placeholder="Cantidad en pesos (COP)"/>
        
        <select id="opcionesDivisas">
            <option value="">Cargando divisas...</option>
        </select>

        <button>Convertir</button>
        <p id="resultado"></p>
    </div>
    </>
  )
}

export default App
