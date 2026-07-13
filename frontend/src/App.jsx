import { useState } from 'react';
import './App.css';
import ListaReservas from './components/ListaReservas';
import FormularioReserva from './components/FormularioReserva';
import EditarReserva from './components/EditarReserva';
import ListaMesas from './components/ListaMesas';

function App() {
    const [vista, setVista] = useState('lista');
    const [reservaEditar, setReservaEditar] = useState(null);

    const handleEditar = (reserva) => {
        setReservaEditar(reserva);
        setVista('editar');
    };

    return (
        <div className="App">
            <h1>Sistema de Reservas</h1>

            <div className="botones">
                <button onClick={() => setVista('lista')}>Ver Reservas</button>
                <button onClick={() => setVista('nueva')}>Nueva Reserva</button>
                <button onClick={() => setVista('mesas')}>Ver Mesas</button>
            </div>

            {vista === 'lista' && (
                <ListaReservas onEditar={handleEditar} />
            )}

            {vista === 'nueva' && (
                <FormularioReserva onGuardado={() => setVista('lista')} />
            )}

            {vista === 'editar' && (
                <EditarReserva 
                    reserva={reservaEditar} 
                    onGuardado={() => setVista('lista')} />
            )}

            {vista === 'mesas' && (
                <ListaMesas />
            )}
        </div>
    );
}

export default App;