import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

// Obtener todas las mesas
export const obtenerMesas = () => {
    return axios.get(API_URL + '/mesas/');
};

// Obtener todas las reservas
export const obtenerReservas = () => {
    return axios.get(API_URL + '/reservas/');
};

// Obtener UNA reserva por ID
export const obtenerReserva = (pk) => {
    return axios. get(API_URL + '/reservas/' + pk + '/');
};

// Crear una nueva reserva
export const crearReserva = (datos) => {
    return axios.post(API_URL + '/reservas/', datos);
};

// Actualizar una reserva existente
export const actualizarReserva = (pk, datos) => {
    return axios.put(API_URL + '/reservas/' + pk + '/', datos);
};

// Eliminar una reserva
export const eliminarReserva = (pk) => {
    return axios. delete(API_URL + '/reservas/' + pk + '/');
};


