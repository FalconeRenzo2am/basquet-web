import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { cerrarSesion } from "../store/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((state) => state.auth);

  const { pathname } = useLocation();
  const saliendo = useRef(false);

  // Cerrar sesión en dos tiempos: primero se navega al Home (lo pide el TP) y recién
  // cuando la URL ya es "/" se borra la sesión. Si se borrara antes, la ruta privada
  // detectaría que no hay token y mandaría al usuario a /login.
  useEffect(() => {
    if (saliendo.current && pathname === "/") {
      saliendo.current = false;
      dispatch(cerrarSesion());
    }
  }, [pathname, dispatch]);

    const handleLogout = () => {
    if (pathname === "/") {
      // Ya estamos en Inicio: alcanza con borrar la sesión
      dispatch(cerrarSesion());
    } else {
      saliendo.current = true;
      navigate("/");
    }
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        🏀 Basquet Jerseys
      </Link>
      <nav className="navbar-links">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        {token ? (
          <>
            <NavLink to="/admin">Panel</NavLink>
            <span className="navbar-user">{user?.nombre}</span>
            <button className="btn btn-outline" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <NavLink to="/login">Ingresar</NavLink>
        )}
      </nav>
    </header>
  );
}
