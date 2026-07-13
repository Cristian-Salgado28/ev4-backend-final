import axios from 'axios';

const API_URL = 'http://20.9.34.189:8000/api';

export const obtenerMesas = () => {
    return axios.get(API_URL + '/mesas/');
};

export const obtenerReservas = () => {
    return axios.get(API_URL + '/reservas/');
};

export const obtenerReserva = (pk) => {
    return axios.get(API_URL + '/reservas/' + pk + '/');
};

export const crearReserva = (datos) => {
    return axios.post(API_URL + '/reservas/', datos);
};

export const actualizarReserva = (pk, datos) => {
    return axios.put(API_URL + '/reservas/' + pk + '/', datos);
};

export const eliminarReserva = (pk) => {
    return axios.delete(API_URL + '/reservas/' + pk + '/');
};


