import Button from './components/Button'
import Card from './components/Card'
import Badge from './components/Badge'
import Alert from './components/Alert'
import BreadCrum from './components/BreadCrum'
import ButtonGroup from './components/ButtonGroup'
import CloseButton from './components/CloseButton'
import Collapse from './components/Collapse'
import Dropdown from './components/Dropdown'
import ListGroup from './components/ListGroup'
import NavBar from './components/NavBar'
import Tabs from './components/Tabs'
import Pagination from './components/Pagination'
import Progress from './components/Progress'
import Spinner from './components/Spinner'
import Select from './components/Select'
import Check from './components/Check'
import Radio from './components/Radio'
import Range from './components/Range'
import Input from './components/Input'

function App() {

  return (
    <>
      <Button text="Aceptar" onClick={() => alert("Has hecho click en Aceptar")} />
      <Card title="Titulo" text="Texto de ejemplo largo y descriptivo para que sirva como una gran demostración." />
      <Badge text="Promociones" />
      <Alert text="Alerta de nuevas promociones!"></Alert>
      <BreadCrum list={["Primer Tomo", "Capítulo 1", "Párrafo 1"]}></BreadCrum>
      <ButtonGroup text_buttons={["Izquierda", "Centro", "Derecho"]}/>
      <CloseButton/>
      <Collapse title="Titulo" text="Descripción muy larga y con mucho mucho texto"></Collapse>
      <Dropdown title="Desplegable" elements={["primero", "segundo", "tercero"]}></Dropdown>
      <ListGroup elements={["El problema de los tres cuerpos", "El bosque negro", "El fin de la muerte"]}></ListGroup>
      <NavBar text="Hola Mundo"></NavBar>
      <Tabs texts={["Inicio", "Desarrollo", "Nudo", "Desenlace"]}></Tabs>
      <Pagination pages_num={6}></Pagination>
      <Progress percentage={75}></Progress>
      <Spinner></Spinner>
      <Select values={["Chocolate", "Vainilla", "Fresa", "Otro"]}></Select>
      <Check text="Márcalo"></Check>
      <Radio text="Botón radio"></Radio>
      <Range text="Rango épico"></Range>
      <Input text="Correo"></Input>
    </>
  )
}

export default App
