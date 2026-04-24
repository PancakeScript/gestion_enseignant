import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
})

API.interceptors.request.use((config)=>{
    const token = localStorage.getItem('token');
    if(token) config.headers.Autherization = `Bearer ${token}`;
    return config;
});

export const login = (data) => API.post('/auth/login', data);
export const getEnseignants = () => API.get('/enseignants');
export const addEnseignant = (data) => API.post('/enseignants', data);
export const updateEnseignant = (id, data) => API.put(`/enseignants/${id}`, data);
export const deleteEnseignant = (id) => API.delete(`/enseignants/${id}`);

