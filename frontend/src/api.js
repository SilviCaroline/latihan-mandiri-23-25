import axios from 'axios';
const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:3000'});
api.interceptors.request.use(config=>{const token=localStorage.getItem('token');if(token)config.headers.Authorization=`Bearer ${token}`;return config;});
api.interceptors.response.use(r=>r,e=>{if(e.response?.status===401&&!e.config?.url?.startsWith('/auth/')){localStorage.removeItem('token');window.dispatchEvent(new Event('session-expired'));}return Promise.reject(e);});
export default api;
export const errorMessage=e=>e.response?.data?.message||e.message||'Terjadi kesalahan';
