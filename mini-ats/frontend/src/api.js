import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export async function listCandidates(params={}){
  const { data } = await api.get('/candidates', { params });
  return data;
}
export async function createCandidate(body){
  const { data } = await api.post('/candidates', body);
  return data;
}
export async function moveCandidate(id, toStatus){
  const { data } = await api.post('/candidates/move', { id, toStatus });
  return data;
}
export async function analytics(){
  const { data } = await api.get('/analytics/stats');
  return data;
}
