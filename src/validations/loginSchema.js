import Joi from "joi";

// Reglas del formulario de login (se validan en el navegador antes de llamar a la API;
// el backend vuelve a validar igual: nunca se confía solo en el frontend).
export const loginSchema = Joi.object({
  email: Joi.string()
    .trim()
    .email({ tlds: { allow: false } })
    .required(),
  password: Joi.string().min(6).required(),
});
