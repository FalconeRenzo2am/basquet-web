# Basquet Jerseys – Frontend

- **Web (Vercel):** https://basquet-web.vercel.app
- **API (Vercel):** https://basquet-api.vercel.app/api
- **Usuario de prueba:** `admin@basquet.com` / `Admin1234`


Frontend del TP final de Metodologías y Desarrollo Web (UAI). Catálogo de camisetas de básquet con panel privado de administración.

- **Backend (API REST):** https://github.com/FalconeRenzo2am/basquet-api
- **Stack:** Vite, React, React Router DOM, Redux Toolkit, React Hook Form, Joi, Axios, Flexbox (CSS).

## Pantallas
- `/` Inicio (pública): lista de camisetas activas traídas de la base de datos, con filtro por liga.
- `/login` (pública): login con validaciones (Joi + React Hook Form) y manejo de errores del servidor.
- `/admin` (privada, requiere sesión): CRUD de camisetas. Baja lógica (se puede restaurar) y baja física, ambas con modal de confirmación. Cerrar sesión redirige al inicio.

Si se entra a `/admin` sin sesión, se redirige a `/login`.

## Cómo correrlo
```bash
npm install
cp .env.example .env     # en Windows: copy .env.example .env
npm run dev
```
`VITE_API_URL` apunta a la API (por defecto la desplegada en Vercel; para el backend local usar `http://localhost:3000/api`).

## Estructura
```
src/
  api/          instancia de axios (token + manejo de 401)
  store/        Redux: auth y camisetas
  validations/  esquemas Joi
  components/   Navbar, ProtectedRoute, Modal, ConfirmModal, CamisetaCard, CamisetaFormModal
  pages/        Home, Login, Admin, NotFound
```

## Deploy
Vercel (preset Vite) con la variable `VITE_API_URL`. `vercel.json` redirige todas las rutas a `index.html` para que React Router funcione al recargar.
