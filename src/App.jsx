import { useState, useEffect } from 'react'
import Navbar from './components/navbar'
import Footer from './components/footer'
import FormularioViaje from './components/formularioViaje'
import { Routes, Route } from 'react-router-dom'
import Inicio from './pages/inicio'
import PaginaExplorar from './pages/explorar'
import PaginaMisViajes from './pages/misViajes'
import Itinerario from './pages/itinerario'
import FormularioActividad from './components/formularioActividad'
import { ViajesContext } from './context/viajesContext'

function App() {
    const [viajes, setViajes] = useState(() => {
        const datosGuardados = localStorage.getItem('viajes')

        return datosGuardados ? JSON.parse(datosGuardados) : []
    })
    const [lugares, setLugares] = useState([])
    const [destino, setDestino] = useState('')
    const [mostrarFormulario, setMostrarFormulario] = useState(false)
    const [viajeEditar, setViajeEditar] = useState(null)
    const [lugarSeleccionado, setLugarSeleccionado] = useState(null)
    const [actividadEditar, setActividadEditar] = useState(null)

    useEffect(() => {
        localStorage.setItem('viajes', JSON.stringify(viajes))
    }, [viajes])

    const clave = import.meta.env.VITE_GEOAPIFY_KEY

    async function buscarDestino(ciudad) {
        setDestino(ciudad)

        try {
            const respuesta = await fetch(
                `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(ciudad)}&type=city&lang=es&limit=1&apiKey=${clave}`,
            )

            if (!respuesta.ok) {
                throw new Error('Error al buscar el destino')
            }

            const datos = await respuesta.json()

            if (datos.features.length === 0) {
                alert('Destino no encontrado')
                return
            }

            const latitud = datos.features[0].properties.lat
            const longitud = datos.features[0].properties.lon

            await buscarLugares(latitud, longitud)
        } catch (error) {
            console.log(error.message)
        }
    }

    function obtenerCategoria(categorias) {
        if (categorias.includes('entertainment.museum')) {
            return 'Museo'
        }

        if (categorias.includes('leisure.park')) {
            return 'Parque'
        }

        if (categorias.includes('tourism.sights.memorial.monument')) {
            return 'Monumento'
        }

        return 'Sitio turístico'
    }

    function obtenerEntrada(categorias) {
        if (categorias.includes('fee')) {
            return 'Entrada con pago'
        }

        if (categorias.includes('no_fee.no')) {
            return 'Entrada gratuita'
        }

        return 'Entrada sin informacion'
    }

    async function buscarLugares(latitud, longitud) {
        try {
            const respuesta = await fetch(
                `https://api.geoapify.com/v2/places?categories=tourism.sights,entertainment.museum,leisure.park&filter=circle:${longitud},${latitud},10000&limit=12&lang=es&apiKey=${clave}`,
            )

            if (!respuesta.ok) {
                throw new Error('Error al buscar los lugares')
            }

            const datos = await respuesta.json()

            const lugaresEncontrados = datos.features
                .filter((lugar) => lugar.properties.name)
                .map((lugar) => ({
                    id: lugar.properties.place_id,
                    nombre: lugar.properties.name,
                    categoria: obtenerCategoria(lugar.properties.categories),
                    descripcion: lugar.properties.description,
                    direccion: lugar.properties.formatted,
                    entrada: obtenerEntrada(lugar.properties.categories),
                    latitud: lugar.properties.lat,
                    longitud: lugar.properties.lon,
                }))

            setLugares(lugaresEncontrados)
        } catch (error) {
            console.log(error.message)
        }
    }

    function guardarViaje(viaje) {
        if (viajeEditar) {
            setViajes(
                viajes.map((viajeActual) =>
                    viajeActual.id === viajeEditar.id
                        ? { ...viajeActual, ...viaje }
                        : viajeActual,
                ),
            )
        } else {
            const nuevoViaje = {
                ...viaje,
                id: crypto.randomUUID(),
                actividades: [],
            }

            setViajes([...viajes, nuevoViaje])
        }

        setMostrarFormulario(false)
        setViajeEditar(null)
    }

    function eliminarViaje(id) {
        setViajes(viajes.filter((viaje) => viaje.id !== id))
    }

    function editarViaje(viaje) {
        setViajeEditar(viaje)
        setMostrarFormulario(true)
    }

    function agregarActividad(actividad) {
        if (actividadEditar) {
            setViajes(
                viajes.map((viaje) =>
                    viaje.id === actividadEditar.viajeId
                        ? {
                              ...viaje,
                              actividades: viaje.actividades.map(
                                  (actividadActual) =>
                                      actividadActual.id === actividadEditar.id
                                          ? {
                                                ...actividadActual,
                                                fecha: actividad.fecha,
                                                hora: actividad.hora,
                                                notas: actividad.notas,
                                            }
                                          : actividadActual,
                              ),
                          }
                        : viaje,
                ),
            )
        } else {
            const nuevaActividad = {
                ...actividad,
                id: crypto.randomUUID(),
            }

            setViajes(
                viajes.map((viaje) =>
                    viaje.id === actividad.viajeId
                        ? {
                              ...viaje,
                              actividades: [
                                  ...viaje.actividades,
                                  nuevaActividad,
                              ],
                          }
                        : viaje,
                ),
            )
        }

        setLugarSeleccionado(null)
        setActividadEditar(null)
    }

    function cambiarEstadoActividad(viajeId, actividadId) {
        setViajes(
            viajes.map((viaje) =>
                viaje.id === viajeId
                    ? {
                          ...viaje,
                          actividades: viaje.actividades.map((actividad) =>
                              actividad.id === actividadId
                                  ? {
                                        ...actividad,
                                        completada: !actividad.completada,
                                    }
                                  : actividad,
                          ),
                      }
                    : viaje,
            ),
        )
    }

    function eliminarActividad(viajeId, actividadId) {
        setViajes(
            viajes.map((viaje) =>
                viaje.id === viajeId
                    ? {
                          ...viaje,
                          actividades: viaje.actividades.filter(
                              (actividad) => actividad.id !== actividadId,
                          ),
                      }
                    : viaje,
            ),
        )
    }

    function editarActividad(actividad) {
        setActividadEditar(actividad)
        setLugarSeleccionado(actividad.lugar)
    }

    return (
        <ViajesContext.Provider value={{ viajes, setViajes }}>
            <div>
                <Navbar
                    onCrearViaje={() => {
                        setViajeEditar(null)
                        setMostrarFormulario(true)
                    }}
                />

                {mostrarFormulario && (
                    <FormularioViaje
                        key={viajeEditar ? viajeEditar.id : 'nuevo'}
                        viajeEditar={viajeEditar}
                        onGuardar={guardarViaje}
                        onCancelar={() => {
                            setMostrarFormulario(false)
                            setViajeEditar(null)
                        }}
                    />
                )}

                {lugarSeleccionado && (
                    <FormularioActividad
                        key={actividadEditar ? actividadEditar.id : 'nuevo'}
                        lugar={lugarSeleccionado}
                        actividadEditar={actividadEditar}
                        onGuardar={agregarActividad}
                        onCancelar={() => {
                            setLugarSeleccionado(null)
                            setActividadEditar(null)
                        }}
                    />
                )}

                <Routes>
                    <Route
                        path="/"
                        element={
                            <Inicio
                                lugares={lugares}
                                destino={destino}
                                onBuscar={buscarDestino}
                                onAgregar={setLugarSeleccionado}
                                onEliminar={eliminarViaje}
                                onEditar={editarViaje}
                            />
                        }
                    />

                    <Route
                        path="/explorar"
                        element={
                            <PaginaExplorar
                                lugares={lugares}
                                destino={destino}
                                onBuscar={buscarDestino}
                                onAgregar={setLugarSeleccionado}
                            />
                        }
                    />

                    <Route
                        path="/mis_viajes"
                        element={
                            <PaginaMisViajes
                                onEliminar={eliminarViaje}
                                onEditar={editarViaje}
                            />
                        }
                    />

                    <Route
                        path="/viaje/:id"
                        element={
                            <Itinerario
                                onCambiarEstado={cambiarEstadoActividad}
                                onEliminar={eliminarActividad}
                                onEditarViaje={editarViaje}
                                onEditar={editarActividad}
                                onBuscar={buscarDestino}
                            />
                        }
                    />
                </Routes>

                <Footer />
            </div>
        </ViajesContext.Provider>
    )
}

export default App
