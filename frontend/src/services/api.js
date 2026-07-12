import axios from "axios";

// La URL del backend se toma de una variable de entorno para poder
// apuntar a localhost en desarrollo y a un servidor real en producción.
// Ver .env.example
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL });

// Adjunta el token JWT guardado (si existe) a cada petición saliente.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("bitacora_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Si el backend responde 401 (token vencido/ inválido), limpiamos la
// sesión local para forzar un nuevo inicio de sesión.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("bitacora_token");
      localStorage.removeItem("bitacora_usuario");
    }
    return Promise.reject(error);
  }
);

export default api;
