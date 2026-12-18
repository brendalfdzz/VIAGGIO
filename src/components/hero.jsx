import { useState } from 'react'
import estilos from './hero.module.css'
import img1 from '../assets/viaggio1.jpg'
import img2 from '../assets/viaggio2.png'

function Hero({ onBuscar }) {
    const [busqueda, setBusqueda] = useState('')

    function buscar(envio) {
        envio.preventDefault()

        if (busqueda.trim() !== '') {
            onBuscar(busqueda.trim())
        }
    }

    return (
        <section className={estilos.hero}>
            <div className={estilos.contenido}>
                <h1>
                    Tu próximo viaje, <br />
                    <em>a tu ritmo</em>
                </h1>

                <p>Encuentra lugares y organiza tu itinerario</p>

                <form className={estilos.buscador} onSubmit={buscar}>
                    <input
                        type="text"
                        placeholder="¿A donde quieres ir?"
                        aria-label="Buscar destino"
                        value={busqueda}
                        onChange={(cambio) => setBusqueda(cambio.target.value)}
                    />

                    <button type="submit" aria-label="Buscar">
                        →
                    </button>
                </form>
            </div>

            <div className={estilos.imagenes}>
                <img src={img2} alt="familia" className={estilos.viaggio2} />

                <img src={img1} alt="paisaje" className={estilos.viaggio1} />
            </div>
        </section>
    )
}

export default Hero
