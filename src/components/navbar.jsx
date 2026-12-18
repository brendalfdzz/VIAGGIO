import { Link } from 'react-router-dom'
import estilos from './navbar.module.css'

function Navbar({ onCrearViaje }) {
    return (
        <header className={estilos.navbar}>
            <h1 className={estilos.logo}>VIAGGIO</h1>

            <nav className={estilos.menu}>
                <Link to="/">Inicio</Link>
                <Link to="/explorar">Explorar</Link>
                <Link to="/mis_viajes">Mis viajes</Link>
            </nav>

            <button className={estilos.boton} onClick={onCrearViaje}>
                + Crear viaje
            </button>
        </header>
    )
}

export default Navbar
