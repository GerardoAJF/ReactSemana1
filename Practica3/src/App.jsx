import './App.css'
import Input from './components/Input'
import Label from './components/Label'
import Button from './components/Button'

function App() {

  return (
      <div className='form'>
        <h1>Calculadora</h1>
        <Input label="Primer número" type="number" />
        <Input label="Segundo número" type="number"/>
        <Label text="Resultado: " />
        <Button text="Calcular" />
      </div>
  )
}

export default App
