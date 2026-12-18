import MisViajes from '../components/misViajes'

function PaginaMisViajes({ onEliminar, onEditar }) {
    return (
        <main>
            <MisViajes onEliminar={onEliminar} onEditar={onEditar} />
        </main>
    )
}

export default PaginaMisViajes
