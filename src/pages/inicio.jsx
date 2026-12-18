import Hero from '../components/hero'
import MisViajes from '../components/misViajes'
import Explorar from '../components/explorar'

function Inicio({
    lugares,
    destino,
    onBuscar,
    onAgregar,
    onEliminar,
    onEditar,
}) {
    return (
        <main>
            <Hero onBuscar={onBuscar} />

            <MisViajes onEliminar={onEliminar} onEditar={onEditar} />

            <Explorar
                lugares={lugares}
                destino={destino}
                onAgregar={onAgregar}
            />
        </main>
    )
}

export default Inicio
