import axios from "axios";

// Instancia de axios ya configurada para hablar con nuestro backend.
// La URL base sale de la variable de entorno VITE_API_URL (archivo .env).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
});

// INTERCEPTOR DE PEDIDOS: antes de enviar cada request, si hay un token guardado
// lo agrega en el header  Authorization: Bearer <token>. El backend lo verifica.
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// INTERCEPTOR DE RESPUESTAS: si una ruta privada responde 401 (token vencido o
// inválido) cerramos la sesión y mandamos al login. El login en sí se excluye,
// porque ahí un 401 solo significa "contraseña incorrecta".
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const esLogin = error.config?.url?.includes("/auth/login");
    if (error.response?.status === 401 && !esLogin) {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

// Convierte cualquier error de axios en un mensaje de texto para mostrar al usuario.
export const mensajeDeError = (error) =>
  error.response?.data?.message || "No se pudo conectar con el servidor";

export default api;
