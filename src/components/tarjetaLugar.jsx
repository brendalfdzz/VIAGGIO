import estilos from './tarjetaLugar.module.css'

function TarjetaLugar({
    nombre,
    direccion,
    categoria,
    entrada,
    descripcion,
    latitud,
    longitud,
    onAgregar,
}) {
    return (
        <article className={estilos.tarjeta}>
            <div className={estilos.encabezado}>
                <h3>{nombre}</h3>

                <button
                    className={estilos.agregar}
                    onClick={onAgregar}
                    aria-label={`Agregar ${nombre} al itinerario`}
                >
                    +
                </button>
            </div>

            <p className={estilos.categoria}>{categoria}</p>

            <p className={estilos.entrada}>{entrada}</p>
            {descripcion && (
                <p className={estilos.descripcion}>{descripcion}</p>
            )}
            <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    latitud != null && longitud != null
                        ? `${latitud},${longitud}`
                        : direccion || nombre,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={estilos.mapa}
            >
                Ver ubicacion
            </a>
        </article>
    )
}

export default TarjetaLugar
