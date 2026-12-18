import { useState } from 'react'
import useViajes from '../hooks/useViajes'
import estilos from './formularioViaje.module.css'

function FormularioActividad({
    lugar,
    onGuardar,
    onCancelar,
    actividadEditar,
}) {
    const { viajes } = useViajes()
    const [actividad, setActividad] = useState(
        actividadEditar || {
            viajeId: '',
            fecha: '',
            hora: '',
            notas: '',
        },
    )

    function manejarCambio(cambio) {
        const { name, value } = cambio.target

        setActividad({
            ...actividad,
            [name]: value,
        })
    }

    const viajeSeleccionado = viajes.find(
        (viaje) => viaje.id === actividad.viajeId,
    )
    function guardarActividad(envio) {
        envio.preventDefault()

        if (
            actividad.viajeId === '' ||
            actividad.fecha === '' ||
            actividad.hora === ''
        ) {
            alert('Completa todos los campos obligatorios')
            return
        }

        if (
            !viajeSeleccionado ||
            actividad.fecha < viajeSeleccionado.fechaInicio ||
            actividad.fecha > viajeSeleccionado.fechaFin
        ) {
            alert('Selecciona una fecha válida para el viaje')
            return
        }

        onGuardar({
            ...actividad,
            lugar: lugar,
            completada: actividadEditar ? actividadEditar.completada : false,
        })
    }
    return (
        <div className={estilos.fondo}>
            <section className={estilos.formulario}>
                <h2>
                    {actividadEditar
                        ? 'Editar actividad'
                        : 'Agregar al itinerario'}
                </h2>

                <h3>{lugar.nombre}</h3>
                <p>{lugar.categoria}</p>

                <form onSubmit={guardarActividad}>
                    <div className={estilos.campo}>
                        <label htmlFor="viajeId">Selecciona un viaje</label>

                        <select
                            id="viajeId"
                            name="viajeId"
                            value={actividad.viajeId}
                            onChange={manejarCambio}
                            disabled={!!actividadEditar}
                            required
                        >
                            <option value="">Selecciona un viaje</option>

                            {viajes.map((viaje) => (
                                <option key={viaje.id} value={viaje.id}>
                                    {viaje.nombre} - {viaje.destino}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className={estilos.campo}>
                        <label htmlFor="fecha">Fecha de visita</label>

                        <input
                            type="date"
                            id="fecha"
                            name="fecha"
                            value={actividad.fecha}
                            onChange={manejarCambio}
                            min={viajeSeleccionado?.fechaInicio}
                            max={viajeSeleccionado?.fechaFin}
                            disabled={!viajeSeleccionado}
                            required
                        />
                    </div>

                    <div className={estilos.campo}>
                        <label htmlFor="hora">Hora de visita</label>

                        <input
                            type="time"
                            id="hora"
                            name="hora"
                            value={actividad.hora}
                            onChange={manejarCambio}
                            required
                        />
                    </div>

                    <div className={estilos.campo}>
                        <label htmlFor="notas">Notas (opcional)</label>

                        <textarea
                            id="notas"
                            name="notas"
                            value={actividad.notas}
                            onChange={manejarCambio}
                            placeholder="Agrega información sobre tu visita"
                        />
                    </div>

                    <div className={estilos.botones}>
                        <button type="submit" className={estilos.guardar}>
                            {actividadEditar
                                ? 'Guardar cambios'
                                : 'Agregar al itinerario'}
                        </button>

                        <button
                            type="button"
                            className={estilos.cancelar}
                            onClick={onCancelar}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </section>
        </div>
    )
}

export default FormularioActividad
