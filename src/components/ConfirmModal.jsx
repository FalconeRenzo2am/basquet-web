import Modal from "./Modal";

// Modal de confirmación (lo pide el TP para borrar): Cancelar / Confirmar.
export default function ConfirmModal({
  titulo,
  mensaje,
  textoConfirmar = "Confirmar",
  peligro = false,
  error,
  cargando = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal titulo={titulo} onClose={onCancel}>
      <p>{mensaje}</p>
      {error && <p className="alert alert-error">{error}</p>}
      <div className="modal-actions">
        <button className="btn btn-outline" onClick={onCancel} disabled={cargando}>
          Cancelar
        </button>
        <button
          className={peligro ? "btn btn-danger" : "btn btn-primary"}
          onClick={onConfirm}
          disabled={cargando}
        >
          {cargando ? "Procesando..." : textoConfirmar}
        </button>
      </div>
    </Modal>
  );
}
