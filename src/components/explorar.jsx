import TarjetaLugar from './tarjetaLugar'
import estilos from './explorar.module.css'

function Explorar({ lugares, destino, onAgregar }) {
    return (
        <section className={estilos.explorar}>
            <h2>
                Explora <em>{destino}</em>
            </h2>

            <div className={estilos.tarjetas}>
                {destino === '' ? (
                    <p className={estilos.vacio}>
                        Busca un destino para descubrir lugares.
                    </p>
                ) : lugares.length === 0 ? (
                    <p className={estilos.vacio}>
                        No hay lugares disponibles para este destino.
                    </p>
                ) : (
                    lugares.map((lugar) => (
                        <TarjetaLugar
                            key={lugar.id}
                            nombre={lugar.nombre}
                            direccion={lugar.direccion}
                            categoria={lugar.categoria}
                            entrada={lugar.entrada}
                            descripcion={lugar.descripcion}
                            latitud={lugar.latitud}
                            longitud={lugar.longitud}
                            onAgregar={() => onAgregar(lugar)}
                        />
                    ))
                )}
            </div>
        </section>
    )
}

export default Explorar
