import { useState, useEffect } from 'react';
import { obtenerMesas, obtenerReserva, actualizarReserva } from '../services/api';

function EditarReserva({ reservaPk, onGuardado, onCancelar }) {
    const [mesas, setMesas] = useState([]);
    const [datos, setDatos] = useState(null);

    useEffect(() => {
        obtenerMesas()
            .then(response => {
                setMesas(response. data);
            });
        
        obtenerReserva(reservaPk)
            .then(response => {
                setDatos(response.data);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    }, [reservaPk]);

    const handleChange = (e) => {
        setDatos({
            ...datos,
            [e. target.name]: e.target. value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        actualizarReserva(reservaPk, datos)
            .then(() => {
                alert('Reserva actualizada');
                onGuardado(); 
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error al actualizar reserva');
            });
    };

    if (!datos) return <p>Cargando...</p>;

    return (
        <div>
            <h2>Editar Reserva</h2>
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
                    {mesas.map(mesa => (
                        <option key={mesa. id} value={mesa.id}>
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
                    value={datos.observacion || ''}
                    onChange={handleChange}
                />
                <button type="submit">Guardar Cambios</button>
                <button type="button" onClick={onCancelar}>Cancelar</button>
            </form>
        </div>
    );
}

export default EditarReserva;