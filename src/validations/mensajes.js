// Mensajes de error de Joi en español. Joi los usa según el "código" del error.
// Se pasan al resolver de react-hook-form (ver LoginPage y CamisetaFormModal).
export const mensajes = {
  "any.required": "Este campo es obligatorio",
  "string.empty": "Este campo es obligatorio",
  "string.base": "Valor inválido",
  "string.min": "Mínimo {{#limit}} caracteres",
  "string.max": "Máximo {{#limit}} caracteres",
  "string.email": "Ingresá un email válido",
  "string.uri": "Ingresá una URL válida (https://...)",
  "string.pattern.base": "Formato inválido",
  "any.only": "Seleccioná una opción válida",
  "number.base": "Ingresá un número válido",
  "number.integer": "Tiene que ser un número entero",
  "number.min": "El valor mínimo es {{#limit}}",
  "number.max": "El valor máximo es {{#limit}}",
};
