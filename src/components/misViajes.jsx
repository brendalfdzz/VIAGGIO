import TarjetaViaje from './tarjetaViaje'
import { Link } from 'react-router-dom'
import useViajes from '../hooks/useViajes'
import estilos from './misViajes.module.css'

function MisViajes({ onEliminar, onEditar }) {
    const { viajes } = useViajes()
    return (
        <section className={estilos.misViajes}>
            <div className={estilos.encabezado}>
                <h2>Mis viajes</h2>
                <Link to="/mis_viajes">Ver todos</Link>
            </div>

            <div className={estilos.tarjetas}>
                {viajes.length === 0 ? (
                    <p className={estilos.vacio}>
                        Todavía no tienes viajes creados
                    </p>
                ) : (
                    viajes.map((viaje) => (
                        <TarjetaViaje
                            key={viaje.id}
                            id={viaje.id}
                            nombre={viaje.nombre}
                            destino={viaje.destino}
                            fechaInicio={viaje.fechaInicio}
                            fechaFin={viaje.fechaFin}
                            cantidad={viaje.actividades.length}
                            onEliminar={() => onEliminar(viaje.id)}
                            onEditar={() => onEditar(viaje)}
                        />
                    ))
                )}
            </div>
        </section>
    )
}

export default MisViajes
