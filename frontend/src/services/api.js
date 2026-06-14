import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api',
});

export const getAtendimentos = (params) =>
  api.get('/atendimentos', { params });

export const getMetricas = () =>
  api.get('/atendimentos/metricas');

export const getTodosAtendimentos = (params) =>
  api.get('/atendimentos', { params: { ...params, limit: 99999, page: 1 } });

export default api;