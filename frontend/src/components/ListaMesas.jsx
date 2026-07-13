import { useState, useEffect } from 'react';
import { obtenerMesas } from '../services/api';

function ListaMesas() {
    const [mesas, setMesas] = useState([]);

    useEffect(() => {
        cargarMesas();
    }, []);

    const cargarMesas = () => {
        obtenerMesas()
            .then(response => {
                setMesas(response.data);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    };

    return (
        <div>
            <h2>Mesas Disponibles</h2>
            <table border="1" cellPadding="10" style={{width: '100%'}}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Número de Mesa</th>
                        <th>Capacidad</th>
                        <th>Disponible</th>
                    </tr>
                </thead>
                <tbody>
                    {mesas.map(mesa => (
                        <tr key={mesa.id}>
                            <td>{mesa.id}</td>
                            <td>Mesa {mesa.numero}</td>
                            <td>{mesa.capacidad} personas</td>
                            <td>{mesa.disponible ? '✅ Sí' : '❌ No'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListaMesas;