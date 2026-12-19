import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPublicas } from "../store/camisetasSlice";
import CamisetaCard from "../components/CamisetaCard";
import { LIGAS } from "../validations/camisetaSchema";

// Página PÚBLICA: muestra las camisetas activas que vienen de la base de datos.
export default function Home() {
  const dispatch = useDispatch();
  const { publicas, status, error } = useSelector((state) => state.camisetas);
  const [liga, setLiga] = useState("");

  useEffect(() => {
    dispatch(fetchPublicas());
  }, [dispatch]);

  const visibles = liga ? publicas.filter((c) => c.liga === liga) : publicas;

  return (
    <section>
      <div className="hero">
        <h1>Camisetas de básquet</h1>
        <p>Las mejores camisetas de la NBA, Euroliga, Liga Nacional y Selecciones.</p>
      </div>

      <div className="filtros">
        <label>
          Filtrar por liga:{" "}
          <select value={liga} onChange={(e) => setLiga(e.target.value)}>
            <option value="">Todas</option>
            {LIGAS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>

      {status === "loading" && <p className="estado">Cargando camisetas...</p>}
      {status === "failed" && <p className="alert alert-error">{error}</p>}
      {status === "succeeded" && visibles.length === 0 && (
        <p className="estado">No hay camisetas para mostrar.</p>
      )}

      <div className="grid">
        {visibles.map((c) => (
          <CamisetaCard key={c._id} camiseta={c} />
        ))}
      </div>
    </section>
  );
}
