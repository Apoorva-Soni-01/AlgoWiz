import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
});

// ── Algorithm endpoints ──────────────────────────────────────────────────────
export const fetchAlgorithms = () => API.get('/algorithms');
export const fetchAlgorithmByKey = (key) => API.get(`/algorithms/${key}`);

// ── Session endpoints ────────────────────────────────────────────────────────
export const createSession = (data) => API.post('/sessions', data);
export const completeSession = (id, stepCount) => API.patch(`/sessions/${id}/complete`, { stepCount });
export const fetchSessions = () => API.get('/sessions');
