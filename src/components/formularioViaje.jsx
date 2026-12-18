import { useState } from 'react'
import estilos from './formularioViaje.module.css'

function FormularioViaje({ viajeEditar, onGuardar, onCancelar }) {
    const [viaje, setViaje] = useState(
        viajeEditar || {
            nombre: '',
            destino: '',
            fechaInicio: '',
            fechaFin: '',
        },
    )

    function manejarCambio(cambio) {
        const { name, value } = cambio.target

        setViaje({ ...viaje, [name]: value })
    }

    function crearViaje(envio) {
        envio.preventDefault()

        if (
            viaje.nombre.trim() == '' ||
            viaje.destino.trim() == '' ||
            viaje.fechaInicio == '' ||
            viaje.fechaFin == ''
        ) {
            alert('Completa todos los campos')
            return
        }

        if (viaje.fechaFin < viaje.fechaInicio) {
            alert(
                'La fecha de finalizacion no puede ser anterior a la fecha de inicio',
            )
            return
        }

        onGuardar(viaje)
    }

    return (
        <div className={estilos.fondo}>
            <section className={estilos.formulario}>
                <h2>{viajeEditar ? 'Editar viaje' : 'Crear viaje'}</h2>

                <form onSubmit={crearViaje}>
                    <div className={estilos.campo}>
                        <label htmlFor="nombre">Nombre del viaje</label>
                        <input
                            type="text"
                            id="nombre"
                            name="nombre"
                            placeholder="Nombre de tu viaje"
                            value={viaje.nombre}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className={estilos.campo}>
                        <label htmlFor="destino">Destino</label>
                        <input
                            type="text"
                            id="destino"
                            name="destino"
                            placeholder="¿A donde quieres viajar?"
                            value={viaje.destino}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className={estilos.campo}>
                        <label htmlFor="fechaInicio">Fecha de inicio</label>
                        <input
                            type="date"
                            id="fechaInicio"
                            name="fechaInicio"
                            value={viaje.fechaInicio}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className={estilos.campo}>
                        <label htmlFor="fechaFin">Fecha de finalizacion</label>
                        <input
                            type="date"
                            id="fechaFin"
                            name="fechaFin"
                            value={viaje.fechaFin}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className={estilos.botones}>
                        <button type="submit" className={estilos.guardar}>
                            {viajeEditar ? 'Guardar cambios' : 'Crear viaje'}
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

export default FormularioViaje
