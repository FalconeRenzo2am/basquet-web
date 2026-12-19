import Joi from "joi";

export const LIGAS = ["NBA", "Euroliga", "Liga Nacional", "Selecciones", "Otra"];
export const TALLES = ["S", "M", "L", "XL", "XXL"];

// Reglas del formulario de alta / edición de camisetas.
// Los inputs de HTML entregan siempre texto: Joi convierte "25" a 25.
// .empty("") hace que un campo vacío cuente como "no enviado".
export const camisetaSchema = Joi.object({
  equipo: Joi.string().trim().min(2).max(80).required(),
  jugador: Joi.string().trim().max(80).allow(""),
  numero: Joi.number().integer().min(0).max(99).empty(""),
  liga: Joi.string()
    .valid(...LIGAS)
    .required(),
  temporada: Joi.string()
    .trim()
    .pattern(/^\d{4}(-\d{2,4})?$/)
    .required()
    .messages({ "string.pattern.base": "Formato: 2024 o 2024-25" }),
  talle: Joi.string()
    .valid(...TALLES)
    .required(),
  precio: Joi.number().min(0).empty("").required(),
  stock: Joi.number().integer().min(0).empty("").required(),
  imagen: Joi.string().trim().uri().allow(""),
  descripcion: Joi.string().trim().max(500).allow(""),
});
