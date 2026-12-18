import { useContext } from 'react'
import { ViajesContext } from '../context/viajesContext'

function useViajes() {
    return useContext(ViajesContext)
}

export default useViajes
