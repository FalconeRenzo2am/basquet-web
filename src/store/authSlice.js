import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api, { mensajeDeError } from "../api/axios";

// Lee el usuario guardado en el navegador (si hay una sesión previa)
const usuarioGuardado = () => {
  try {
    return JSON.parse(sessionStorage.getItem("user"));
  } catch {
    return null;
  }
};

// Thunk = acción asíncrona. Llama a POST /auth/login y, si sale bien,
// guarda el token en sessionStorage para que la sesión sobreviva a un F5.
export const login = createAsyncThunk(
  "auth/login",
  async (credenciales, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/auth/login", credenciales);
      sessionStorage.setItem("token", data.data.token);
      sessionStorage.setItem("user", JSON.stringify(data.data.user));
      return data.data; // { token, user }
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: sessionStorage.getItem("token"),
    user: usuarioGuardado(),
    status: "idle", // idle | loading | succeeded | failed
    error: null,
  },
  reducers: {
    sesionCerrada(state) {
      state.token = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

const { sesionCerrada } = authSlice.actions;

// Cerrar sesión: borra el token del navegador y vacía el estado de Redux.
export const cerrarSesion = () => (dispatch) => {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("user");
  dispatch(sesionCerrada());
};

export default authSlice.reducer;
