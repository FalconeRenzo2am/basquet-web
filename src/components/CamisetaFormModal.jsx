import { useState } from "react";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { useDispatch } from "react-redux";
import Modal from "./Modal";
import { camisetaSchema, LIGAS, TALLES } from "../validations/camisetaSchema";
import { mensajes } from "../validations/mensajes";
import { crearCamiseta, editarCamiseta } from "../store/camisetasSlice";

const vacio = {
  equipo: "",
  jugador: "",
  numero: "",
  liga: "",
  temporada: "",
  talle: "",
  precio: "",
  stock: "",
  imagen: "",
  descripcion: "",
};

// Formulario de alta y edición. Si recibe "camiseta" edita; si no, crea.
export default function CamisetaFormModal({ camiseta, onClose, onSaved }) {
  const dispatch = useDispatch();
  const editando = Boolean(camiseta);
  const [errorServidor, setErrorServidor] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: joiResolver(camisetaSchema, { abortEarly: false, messages: mensajes }),
    defaultValues: editando
      ? {
          ...vacio,
          ...Object.fromEntries(
            Object.keys(vacio).map((k) => [k, camiseta[k] ?? ""])
          ),
        }
      : vacio,
  });

  // "valores" ya viene validado y con los números convertidos por Joi
  const onSubmit = async (valores) => {
    setErrorServidor(null);
    // Los campos opcionales vacíos ("" o undefined) no se envían, porque
    // el backend rechaza numero = "".
    const datos = Object.fromEntries(
      Object.entries(valores).filter(([clave, v]) => {
        if (v === undefined) return false;
        if (v === "" && clave === "numero") return false;
        return true;
      })
    );
    try {
      if (editando) {
        await dispatch(editarCamiseta({ id: camiseta._id, datos })).unwrap();
        onSaved("Camiseta actualizada correctamente");
      } else {
        await dispatch(crearCamiseta(datos)).unwrap();
        onSaved("Camiseta creada correctamente");
      }
    } catch (mensaje) {
      setErrorServidor(typeof mensaje === "string" ? mensaje : "No se pudo guardar");
    }
  };

  const campo = (nombre) => errors[nombre] && <span className="field-error">{errors[nombre].message}</span>;

  return (
    <Modal titulo={editando ? "Editar camiseta" : "Nueva camiseta"} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-row">
          <label>
            Equipo *
            <input type="text" {...register("equipo")} />
            {campo("equipo")}
          </label>
          <label>
            Jugador
            <input type="text" {...register("jugador")} />
            {campo("jugador")}
          </label>
          <label>
            Número
            <input type="number" {...register("numero")} />
            {campo("numero")}
          </label>
        </div>

        <div className="form-row">
          <label>
            Liga *
            <select {...register("liga")}>
              <option value="">Elegí una liga</option>
              {LIGAS.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            {campo("liga")}
          </label>
          <label>
            Temporada *
            <input type="text" placeholder="2024-25" {...register("temporada")} />
            {campo("temporada")}
          </label>
          <label>
            Talle *
            <select {...register("talle")}>
              <option value="">Elegí un talle</option>
              {TALLES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {campo("talle")}
          </label>
        </div>

        <div className="form-row">
          <label>
            Precio (ARS) *
            <input type="number" step="any" {...register("precio")} />
            {campo("precio")}
          </label>
          <label>
            Stock *
            <input type="number" {...register("stock")} />
            {campo("stock")}
          </label>
        </div>

        <label>
          URL de la imagen
          <input type="text" placeholder="https://..." {...register("imagen")} />
          {campo("imagen")}
        </label>

        <label>
          Descripción
          <textarea rows="3" {...register("descripcion")} />
          {campo("descripcion")}
        </label>

        {errorServidor && <p className="alert alert-error">{errorServidor}</p>}

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
