import Hero from '../components/hero'
import Explorar from '../components/explorar'

function PaginaExplorar({ lugares, destino, onBuscar, onAgregar }) {
    return (
        <main>
            <Hero onBuscar={onBuscar} />

            <Explorar
                lugares={lugares}
                destino={destino}
                onAgregar={onAgregar}
            />
        </main>
    )
}

export default PaginaExplorar
