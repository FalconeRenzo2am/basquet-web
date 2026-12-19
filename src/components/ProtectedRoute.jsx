import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

// Ruta privada: si no hay token, redirige al login en vez de mostrar la página.
// Envuelve a las rutas hijas (<Outlet /> es donde se dibuja la ruta hija).
export default function ProtectedRoute() {
  const token = useSelector((state) => state.auth.token);
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
