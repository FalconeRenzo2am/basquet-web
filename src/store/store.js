import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import camisetasReducer from "./camisetasSlice";

// El store de Redux: un único objeto con todo el estado global de la app.
//   state.auth       -> token y usuario logueado
//   state.camisetas  -> listas de camisetas traídas de la API
export const store = configureStore({
  reducer: {
    auth: authReducer,
    camisetas: camisetasReducer,
  },
});
