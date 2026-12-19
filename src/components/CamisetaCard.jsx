const formatoPrecio = (n) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

// Tarjeta de una camiseta en la página pública.
export default function CamisetaCard({ camiseta }) {
  const { equipo, jugador, numero, liga, temporada, talle, precio, stock, imagen, descripcion } = camiseta;
  return (
    <article className="card">
      {imagen ? (
        <img className="card-img" src={imagen} alt={`Camiseta ${equipo}`} loading="lazy" />
      ) : (
        <div className="card-img card-img-vacia">🏀</div>
      )}
      <div className="card-body">
        <span className="badge">{liga}</span>
        <h3>{equipo}</h3>
        <p className="card-sub">
          {jugador ? `${jugador}${numero !== undefined && numero !== null ? ` #${numero}` : ""} · ` : ""}
          {temporada} · Talle {talle}
        </p>
        {descripcion && <p className="card-desc">{descripcion}</p>}
        <div className="card-footer">
          <strong>{formatoPrecio(precio)}</strong>
          <span className={stock > 0 ? "stock" : "stock sin-stock"}>
            {stock > 0 ? `${stock} en stock` : "Sin stock"}
          </span>
        </div>
      </div>
    </article>
  );
}
