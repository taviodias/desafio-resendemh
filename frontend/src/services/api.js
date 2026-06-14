import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
});

export const getAtendimentos = (params) =>
  api.get('/atendimentos', { params });

export const getMetricas = () =>
  api.get('/atendimentos/metricas');

export default api;