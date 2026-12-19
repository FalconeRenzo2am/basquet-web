import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTodas,
  darDeBaja,
  restaurarCamiseta,
  eliminarDefinitivo,
} from "../store/camisetasSlice";
import CamisetaFormModal from "../components/CamisetaFormModal";
import ConfirmModal from "../components/ConfirmModal";

// Página PRIVADA: CRUD completo de camisetas.
export default function Admin() {
  const dispatch = useDispatch();
  const { todas, status, error } = useSelector((state) => state.camisetas);

  const [formulario, setFormulario] = useState(null); // null | "nueva" | camiseta a editar
  const [confirmacion, setConfirmacion] = useState(null); // { tipo: "baja" | "definitivo", camiseta }
  const [errorModal, setErrorModal] = useState(null);
  const [procesando, setProcesando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const temporizador = useRef(null);

  useEffect(() => {
    dispatch(fetchTodas());
  }, [dispatch]);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const mostrarAviso = (mensaje) => {
    setAviso(mensaje);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setAviso(null), 4000);
  };

  const cerrarConfirmacion = () => {
    setConfirmacion(null);
    setErrorModal(null);
  };

  const confirmar = async () => {
    const { tipo, camiseta } = confirmacion;
    setProcesando(true);
    setErrorModal(null);
    try {
      if (tipo === "baja") {
        await dispatch(darDeBaja(camiseta._id)).unwrap();
        mostrarAviso("Camiseta dada de baja (ya no se muestra en la página pública)");
      } else {
        await dispatch(eliminarDefinitivo(camiseta._id)).unwrap();
        mostrarAviso("Camiseta eliminada definitivamente de la base de datos");
      }
      setConfirmacion(null);
    } catch (mensaje) {
      setErrorModal(typeof mensaje === "string" ? mensaje : "No se pudo completar la operación");
    } finally {
      setProcesando(false);
    }
  };

  const restaurar = async (camiseta) => {
    try {
      await dispatch(restaurarCamiseta(camiseta._id)).unwrap();
      mostrarAviso("Camiseta restaurada (vuelve a mostrarse en la página pública)");
    } catch (mensaje) {
      mostrarAviso(typeof mensaje === "string" ? mensaje : "No se pudo restaurar");
    }
  };

  const guardado = (mensaje) => {
    setFormulario(null);
    mostrarAviso(mensaje);
  };

  return (
    <section>
      <div className="admin-header">
        <h1>Panel de administración</h1>
        <button className="btn btn-primary" onClick={() => setFormulario("nueva")}>
          + Nueva camiseta
        </button>
      </div>

      {aviso && <p className="alert alert-ok">{aviso}</p>}
      {status === "loading" && <p className="estado">Cargando...</p>}
      {status === "failed" && <p className="alert alert-error">{error}</p>}
      {status === "succeeded" && todas.length === 0 && <p className="estado">Todavía no hay camisetas.</p>}

      {todas.length > 0 && (
        <div className="tabla-wrap">
          <table className="tabla">
            <thead>
              <tr>
                <th>Equipo</th>
                <th>Jugador</th>
                <th>Liga</th>
                <th>Temporada</th>
                <th>Talle</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {todas.map((c) => (
                <tr key={c._id} className={c.activo ? "" : "fila-inactiva"}>
                  <td>{c.equipo}</td>
                  <td>{c.jugador || "-"}</td>
                  <td>{c.liga}</td>
                  <td>{c.temporada}</td>
                  <td>{c.talle}</td>
                  <td>${c.precio}</td>
                  <td>{c.stock}</td>
                  <td>
                    <span className={c.activo ? "badge badge-ok" : "badge badge-off"}>
                      {c.activo ? "Activa" : "De baja"}
                    </span>
                  </td>
                  <td className="acciones">
                    <button className="btn btn-small btn-outline" onClick={() => setFormulario(c)}>
                      Editar
                    </button>
                    {c.activo ? (
                      <button
                        className="btn btn-small btn-warning"
                        onClick={() => setConfirmacion({ tipo: "baja", camiseta: c })}
                      >
                        Dar de baja
                      </button>
                    ) : (
                      <button className="btn btn-small btn-outline" onClick={() => restaurar(c)}>
                        Restaurar
                      </button>
                    )}
                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => setConfirmacion({ tipo: "definitivo", camiseta: c })}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formulario && (
        <CamisetaFormModal
          camiseta={formulario === "nueva" ? null : formulario}
          onClose={() => setFormulario(null)}
          onSaved={guardado}
        />
      )}

      {confirmacion && (
        <ConfirmModal
          titulo={confirmacion.tipo === "baja" ? "Dar de baja" : "Eliminar definitivamente"}
          mensaje={
            confirmacion.tipo === "baja"
              ? `¿Dar de baja la camiseta de ${confirmacion.camiseta.equipo}? Dejará de verse en la página pública pero podrás restaurarla.`
              : `¿Eliminar definitivamente la camiseta de ${confirmacion.camiseta.equipo}? Se borra de la base de datos y no se puede deshacer.`
          }
          textoConfirmar={confirmacion.tipo === "baja" ? "Dar de baja" : "Eliminar para siempre"}
          peligro={confirmacion.tipo === "definitivo"}
          error={errorModal}
          cargando={procesando}
          onConfirm={confirmar}
          onCancel={cerrarConfirmacion}
        />
      )}
    </section>
  );
}
