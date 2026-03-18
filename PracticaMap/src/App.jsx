import './App.css'
import recipes from './data/recipes';
import Card from './components/Card.jsx'

function App() {
    return (
        <>
            <h1>Tarjetas</h1>
            <div className='collage'>
                {recipes.map(recipe =>
                    <Card key={"card" + recipe.id} img={recipe.imagen} title={recipe.titulo} description={recipe.descripcion} />
                )}
            </div>
        </>
    )
}

export default App
