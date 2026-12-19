import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { login } from "../store/authSlice";
import { loginSchema } from "../validations/loginSchema";
import { mensajes } from "../validations/mensajes";

// Página PÚBLICA de login.
export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, status, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: joiResolver(loginSchema, { abortEarly: false, messages: mensajes }),
    defaultValues: { email: "", password: "" },
  });

  // Si ya hay sesión iniciada no tiene sentido mostrar el login
  if (token) return <Navigate to="/admin" replace />;

  const onSubmit = async (valores) => {
    const resultado = await dispatch(login(valores));
    if (login.fulfilled.match(resultado)) navigate("/admin");
  };

  return (
    <section className="login">
      <h1>Iniciar sesión</h1>
      <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>
          Email
          <input type="email" autoComplete="username" {...register("email")} />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </label>
        <label>
          Contraseña
          <input type="password" autoComplete="current-password" {...register("password")} />
          {errors.password && <span className="field-error">{errors.password.message}</span>}
        </label>
        {status === "failed" && error && <p className="alert alert-error">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </section>
  );
}
