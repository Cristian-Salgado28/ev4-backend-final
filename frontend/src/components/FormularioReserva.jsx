import { useState, useEffect } from 'react';
import { obtenerMesas, crearReserva } from '../services/api';

function FormularioReserva({ onGuardado }) {
    const [mesas, setMesas] = useState([]);
    
    const [datos, setDatos] = useState({
        nombreCliente: '',
        telefono: '',
        fechaReserva: '',
        horaReserva: '',
        cantidadPersonas: '',
        mesa: '',
        estado: 'RESERVADO',
        observacion: ''
    });

    useEffect(() => {
        obtenerMesas()
            .then(response => {
                setMesas(response. data);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }, []);

    const handleChange = (e) => {
        setDatos({
            ...datos,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        crearReserva(datos)
            .then(() => {
                alert('Reserva creada');
                onGuardado(); 
                setDatos({
                    nombreCliente: '',
                    telefono: '',
                    fechaReserva: '',
                    horaReserva: '',
                    cantidadPersonas:  '',
                    mesa: '',
                    estado: 'RESERVADO',
                    observacion:  ''
                });
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error al crear reserva');
            });
    };

    return (
        <div>
            <h2>Nueva Reserva</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    name="nombreCliente" 
                    placeholder="Nombre Cliente" 
                    value={datos.nombreCliente}
                    onChange={handleChange}
                    required 
                />
                <input 
                    type="text" 
                    name="telefono" 
                    placeholder="Teléfono" 
                    value={datos.telefono}
                    onChange={handleChange}
                    required 
                />
                <input 
                    type="date" 
                    name="fechaReserva" 
                    value={datos.fechaReserva}
                    onChange={handleChange}
                    required 
                />
                <input 
                    type="time" 
                    name="horaReserva" 
                    value={datos.horaReserva}
                    onChange={handleChange}
                    required 
                />
                <input 
                    type="number" 
                    name="cantidadPersonas" 
                    placeholder="Cantidad Personas" 
                    value={datos.cantidadPersonas}
                    onChange={handleChange}
                    min="1"
                    max="15"
                    required 
                />
                <select 
                    name="mesa" 
                    value={datos.mesa}
                    onChange={handleChange}
                    required
                >
                    <option value="">Seleccionar Mesa</option>
                    {mesas. map(mesa => (
                        <option key={mesa.id} value={mesa.id}>
                            Mesa {mesa.numero} (Capacidad: {mesa.capacidad})
                        </option>
                    ))}
                </select>
                <select 
                    name="estado" 
                    value={datos. estado}
                    onChange={handleChange}
                >
                    <option value="RESERVADO">Reservado</option>
                    <option value="COMPLETADA">Completada</option>
                    <option value="ANULADA">Anulada</option>
                    <option value="NO_ASISTEN">No Asisten</option>
                </select>
                <textarea 
                    name="observacion" 
                    placeholder="Observaciones" 
                    value={datos. observacion}
                    onChange={handleChange}
                />
                <button type="submit">Crear Reserva</button>
            </form>
        </div>
    );
}

export default FormularioReserva;