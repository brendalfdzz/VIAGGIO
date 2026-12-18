import { Link } from 'react-router-dom'
import estilos from './tarjetaViaje.module.css'

function TarjetaViaje({
    id,
    nombre,
    destino,
    fechaInicio,
    fechaFin,
    cantidad,
    onEliminar,
    onEditar,
}) {
    return (
        <article className={estilos.tarjeta}>
            <Link to={`/viaje/${id}`} className={estilos.contenido}>
                <div>
                    <h3>{nombre}</h3>

                    <p className={estilos.destino}>{destino}</p>
                </div>

                <p className={estilos.fechas}>
                    {fechaInicio.split('-').reverse().join('/')} -{' '}
                    {fechaFin.split('-').reverse().join('/')}
                </p>

                <p className={estilos.cantidad}>
                    {cantidad} {cantidad === 1 ? 'lugar' : 'lugares'} por
                    visitar
                </p>
            </Link>

            <div className={estilos.botones}>
                <button type="button" onClick={onEditar}>
                    Editar
                </button>

                <button type="button" onClick={onEliminar}>
                    Eliminar
                </button>
            </div>
        </article>
    )
}

export default TarjetaViaje
