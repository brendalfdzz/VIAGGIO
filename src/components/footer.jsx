import { Link } from 'react-router-dom'
import estilos from './footer.module.css'

function Footer() {
    return (
        <footer className={estilos.footer}>
            <div className={estilos.contenido}>
                <div className={estilos.marca}>
                    <h2>VIAGGIO</h2>
                    <p>
                        <em>El mundo, a tu ritmo</em>
                    </p>
                </div>

                <div className={estilos.enlaces}>
                    <Link to="/">Inicio</Link>
                    <Link to="/explorar">Explorar</Link>
                    <Link to="/mis_viajes">Mis viajes</Link>
                </div>
            </div>

            <div className={estilos.creditos}>
                <p>VIAGGIO - brenda fernandez</p>
            </div>
        </footer>
    )
}

export default Footer
