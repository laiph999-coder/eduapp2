import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

export const getTopics = () => api.get('/api/topics');
export const getQuestionTypes = () => api.get('/api/question-types');
export const getDifficulties = () => api.get('/api/difficulties');
export const getQuestions = (params) => api.get('/api/questions', { params });
export const generateExam = (data) => api.post('/api/generate-exam', data);
export const generateExamCustom = (data) => api.post('/api/generate-exam-custom', data);
export const getStats = () => api.get('/api/stats');
export const getAvailableCounts = (params) => api.get('/api/available-counts', { params });

export default api;
