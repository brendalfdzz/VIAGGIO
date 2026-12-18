import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import useViajes from '../hooks/useViajes'
import estilos from './itinerario.module.css'

function Itinerario({
    onCambiarEstado,
    onEliminar,
    onEditar,
    onEditarViaje,
    onBuscar,
}) {
    const { viajes } = useViajes()
    const { id } = useParams()
    const [filtro, setFiltro] = useState('todas')
    const [diaAbierto, setDiaAbierto] = useState('')
    const viaje = viajes.find((viaje) => viaje.id === id)

    if (!viaje) {
        return <p>Viaje no encontrado</p>
    }

    const dias = []

    const fechaActual = new Date(viaje.fechaInicio)
    const fechaFinal = new Date(viaje.fechaFin)

    while (fechaActual <= fechaFinal) {
        dias.push(fechaActual.toISOString().split('T')[0])

        fechaActual.setUTCDate(fechaActual.getUTCDate() + 1)
    }

    const actividadesFiltradas = viaje.actividades.filter((actividad) => {
        if (filtro === 'pendientes') {
            return !actividad.completada
        }

        if (filtro === 'visitadas') {
            return actividad.completada
        }

        return true
    })

    return (
        <main className={estilos.itinerario}>
            <div className={estilos.encabezado}>
                <div>
                    <h1>{viaje.nombre}</h1>
                    <h2>{viaje.destino}</h2>

                    <p>
                        {viaje.fechaInicio.split('-').reverse().join('/')} -{' '}
                        {viaje.fechaFin.split('-').reverse().join('/')}
                    </p>
                </div>

                <button
                    className={estilos.editarViaje}
                    onClick={() => onEditarViaje(viaje)}
                >
                    Editar viaje
                </button>
            </div>

            <h2 className={estilos.titulo}>Mi itinerario</h2>

            <div className={estilos.filtros}>
                <button
                    className={filtro === 'todas' ? estilos.activo : ''}
                    onClick={() => setFiltro('todas')}
                >
                    Todas
                </button>

                <button
                    className={filtro === 'pendientes' ? estilos.activo : ''}
                    onClick={() => setFiltro('pendientes')}
                >
                    Pendientes
                </button>

                <button
                    className={filtro === 'visitadas' ? estilos.activo : ''}
                    onClick={() => setFiltro('visitadas')}
                >
                    Visitadas
                </button>
            </div>

            <div className={estilos.actividades}>
                {dias.map((dia, indice) => {
                    const actividadesDia = actividadesFiltradas
                        .filter((actividad) => actividad.fecha === dia)
                        .sort((a, b) => a.hora.localeCompare(b.hora))

                    return (
                        <div key={dia} className={estilos.dia}>
                            <button
                                className={estilos.acordeon}
                                onClick={() =>
                                    setDiaAbierto(diaAbierto === dia ? '' : dia)
                                }
                            >
                                <span>
                                    Día {indice + 1} - {dia.split('-')[2]}/
                                    {dia.split('-')[1]}
                                </span>

                                <span className={estilos.informacion}>
                                    <span className={estilos.cantidad}>
                                        {actividadesDia.length}{' '}
                                        {actividadesDia.length === 1
                                            ? 'actividad'
                                            : 'actividades'}
                                    </span>

                                    <span className={estilos.simbolo}>
                                        {diaAbierto === dia ? '−' : '+'}
                                    </span>
                                </span>
                            </button>
                            {diaAbierto === dia && (
                                <div className={estilos.contenidoDia}>
                                    {actividadesDia.length === 0 ? (
                                        <div className={estilos.vacio}>
                                            {viaje.actividades.some(
                                                (actividad) =>
                                                    actividad.fecha === dia,
                                            ) ? (
                                                <p>
                                                    No hay actividades para este
                                                    filtro
                                                </p>
                                            ) : (
                                                <>
                                                    <p>
                                                        Todavía no tienes
                                                        actividades para este
                                                        día
                                                    </p>

                                                    <Link
                                                        to="/explorar"
                                                        className={
                                                            estilos.explorar
                                                        }
                                                        onClick={() =>
                                                            onBuscar(
                                                                viaje.destino,
                                                            )
                                                        }
                                                    >
                                                        Explora lugares
                                                    </Link>
                                                </>
                                            )}
                                        </div>
                                    ) : (
                                        actividadesDia.map((actividad) => (
                                            <article
                                                key={actividad.id}
                                                className={estilos.tarjeta}
                                            >
                                                <div
                                                    className={
                                                        estilos.encabezadoTarjeta
                                                    }
                                                >
                                                    <h3>
                                                        {actividad.lugar.nombre}
                                                    </h3>

                                                    <span
                                                        className={
                                                            actividad.completada
                                                                ? estilos.visitado
                                                                : estilos.pendiente
                                                        }
                                                    >
                                                        {actividad.completada
                                                            ? 'Visitado'
                                                            : 'Pendiente'}
                                                    </span>
                                                </div>

                                                <p
                                                    className={
                                                        estilos.categoria
                                                    }
                                                >
                                                    {actividad.lugar.categoria}
                                                </p>

                                                <p className={estilos.entrada}>
                                                    {actividad.lugar.entrada}
                                                </p>
                                                {actividad.lugar
                                                    .descripcion && (
                                                    <p
                                                        className={
                                                            estilos.descripcion
                                                        }
                                                    >
                                                        {
                                                            actividad.lugar
                                                                .descripcion
                                                        }
                                                    </p>
                                                )}
                                                <p
                                                    className={
                                                        estilos.direccion
                                                    }
                                                >
                                                    {actividad.lugar.direccion}
                                                </p>
                                                <a
                                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                                        actividad.lugar
                                                            .latitud != null &&
                                                            actividad.lugar
                                                                .longitud !=
                                                                null
                                                            ? `${actividad.lugar.latitud},${actividad.lugar.longitud}`
                                                            : actividad.lugar
                                                                  .direccion ||
                                                                  actividad
                                                                      .lugar
                                                                      .nombre,
                                                    )}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={estilos.mapa}
                                                >
                                                    Ver ubicacion
                                                </a>
                                                <p>Hora: {actividad.hora}</p>

                                                {actividad.notas && (
                                                    <p>
                                                        Notas: {actividad.notas}
                                                    </p>
                                                )}

                                                <div
                                                    className={estilos.botones}
                                                >
                                                    <button
                                                        onClick={() =>
                                                            onCambiarEstado(
                                                                viaje.id,
                                                                actividad.id,
                                                            )
                                                        }
                                                    >
                                                        {actividad.completada
                                                            ? 'Marcar como pendiente'
                                                            : 'Marcar como visitado'}
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            onEditar(actividad)
                                                        }
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            onEliminar(
                                                                viaje.id,
                                                                actividad.id,
                                                            )
                                                        }
                                                    >
                                                        Eliminar
                                                    </button>
                                                </div>
                                            </article>
                                        ))
                                    )}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </main>
    )
}

export default Itinerario
