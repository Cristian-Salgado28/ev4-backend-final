import { useState, useEffect } from 'react';
import { obtenerReservas, eliminarReserva } from '../services/api';

function ListaReservas({ onEditar }) {
    const [reservas, setReservas] = useState([]);

    useEffect(() => {
        cargarReservas();
    }, []);

    const cargarReservas = () => {
        obtenerReservas()
            .then(response => {
                const reservasOrdenadas = response.data.sort((a, b) => a.id - b.id);
                setReservas(reservasOrdenadas);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    };

    const handleEliminar = (pk) => {
        if (window.confirm('¿Eliminar esta reserva?')) {
            eliminarReserva(pk)
                .then(() => {
                    cargarReservas(); 
                    alert('Reserva eliminada');
                })
                .catch(error => {
                    console. error('Error:', error);
                });
        }
    };

    return (
        <div>
            <h2>Lista de Reservas</h2>
            <table border="1" cellPadding="10" style={{width: '100%'}}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Cliente</th>
                        <th>Teléfono</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Personas</th>
                        <th>Mesa</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Recorre cada reserva y crea una fila */}
                    {reservas.map(reserva => (
                        <tr key={reserva.id}>
                            <td>{reserva.id}</td>
                            <td>{reserva.nombreCliente}</td>
                            <td>{reserva.telefono}</td>
                            <td>{reserva.fechaReserva}</td>
                            <td>{reserva. horaReserva}</td>
                            <td>{reserva.cantidadPersonas}</td>
                            <td>{reserva.MesaInfo}</td>
                            <td>{reserva.estado}</td>
                            <td>
                                <button onClick={() => onEditar(reserva)}>Editar</button>
                                <button onClick={() => handleEliminar(reserva.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListaReservas;