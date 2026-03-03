import { useEffect, useState } from "react"

const App = () => {
  const [divisas, setDivisas] = useState([{"moneda":"USD", "nombre":"Dolar"}])
  const [divisaDefinitiva, setDivisaDefinitiva] = useState(null)
  const [valorInput, setValorInput] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    consultar()
  }, [])

  const consultar = async () => {
    try {
      let url = "https://co.dolarapi.com/v1/cotizaciones"
      const resultado = await fetch(url)
      const data = await resultado.json()
      setDivisas(data)
    } catch(error) {
      console.log(error)
    }
  }

  const cambioDivisa = (idDivisa) => {
    const divisaEncontrada = divisas.find(objDivisa => objDivisa.moneda === idDivisa)
    setDivisaDefinitiva(divisaEncontrada)
  }

  const convertir = () => {
   
    if (valorInput <= 0) {
      setError(' La cantidad debe ser mayor a 0')
      return
    }
    
    if (!divisaDefinitiva) {
      setError(' Selecciona una divisa')
      return
    }
    
    setError('') 
    
   
    const resultado = valorInput / divisaDefinitiva.ultimoCierre
    alert(`${valorInput} COP = ${resultado.toFixed(2)} ${divisaDefinitiva.moneda}`)
  }

  return (
    <div className="contenedor">
      <h1>Convertir desde COP</h1>
      
      <input 
        type="number" 
        placeholder="Cantidad en pesos (COP)"
        onChange={(e) => setValorInput(parseFloat(e.target.value) || 0)}
      />
      
      <select onChange={(e) => cambioDivisa(e.target.value)}>
        <option value="">Selecciona divisa</option>
        {divisas.map((divisa, index) => (
          <option key={index} value={divisa.moneda}>
            {divisa.nombre}
          </option>
        ))}
      </select>
      
      <button onClick={convertir}>Convertir</button>
      
      {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
  )
}

export default App