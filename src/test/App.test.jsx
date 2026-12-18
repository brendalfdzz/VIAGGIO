import { test, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from '../App'

test('muestra el formulario para crear un viaje', () => {
    render(
        <BrowserRouter>
            <App />
        </BrowserRouter>,
    )

    fireEvent.click(screen.getByText('+ Crear viaje'))

    expect(screen.getByLabelText('Nombre del viaje')).toBeInTheDocument()
})

test('crea un viaje correctamente', () => {
    render(
        <BrowserRouter>
            <App />
        </BrowserRouter>,
    )

    fireEvent.click(screen.getByText('+ Crear viaje'))

    fireEvent.change(screen.getByLabelText('Nombre del viaje'), {
        target: { value: 'Vacaciones en Madrid' },
    })

    fireEvent.change(screen.getByLabelText('Destino'), {
        target: { value: 'Madrid' },
    })

    fireEvent.change(screen.getByLabelText('Fecha de inicio'), {
        target: { value: '2027-06-10' },
    })

    fireEvent.change(screen.getByLabelText('Fecha de finalizacion'), {
        target: { value: '2027-06-15' },
    })

    fireEvent.click(
        screen.getByRole('button', {
            name: 'Crear viaje',
        }),
    )

    expect(screen.getByText('Vacaciones en Madrid')).toBeInTheDocument()
})

test('cierra el formulario al cancelar', () => {
    render(
        <BrowserRouter>
            <App />
        </BrowserRouter>,
    )

    fireEvent.click(screen.getByText('+ Crear viaje'))

    fireEvent.click(
        screen.getByRole('button', {
            name: 'Cancelar',
        }),
    )

    expect(screen.queryByLabelText('Nombre del viaje')).not.toBeInTheDocument()
})
