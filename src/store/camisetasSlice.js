import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api, { mensajeDeError } from "../api/axios";

// ---------- Thunks (una por cada operación contra la API) ----------

// Pública: solo camisetas activas (lo que ve cualquier visitante)
export const fetchPublicas = createAsyncThunk(
  "camisetas/fetchPublicas",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/camisetas");
      return data.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// Privada: todas, incluidas las dadas de baja lógica
export const fetchTodas = createAsyncThunk(
  "camisetas/fetchTodas",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/camisetas/admin/todas");
      return data.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// CREATE
export const crearCamiseta = createAsyncThunk(
  "camisetas/crear",
  async (datos, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/camisetas", datos);
      return data.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// UPDATE
export const editarCamiseta = createAsyncThunk(
  "camisetas/editar",
  async ({ id, datos }, { rejectWithValue }) => {
    try {
      const { data } = await api.put(`/camisetas/${id}`, datos);
      return data.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// DELETE lógico: queda guardada pero inactiva (activo: false)
export const darDeBaja = createAsyncThunk(
  "camisetas/darDeBaja",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.delete(`/camisetas/${id}`);
      return data.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// Deshace la baja lógica
export const restaurarCamiseta = createAsyncThunk(
  "camisetas/restaurar",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await api.patch(`/camisetas/${id}/restaurar`);
      return data.data;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// DELETE físico: se borra de la base de datos para siempre
export const eliminarDefinitivo = createAsyncThunk(
  "camisetas/eliminarDefinitivo",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/camisetas/${id}/definitivo`);
      return id;
    } catch (error) {
      return rejectWithValue(mensajeDeError(error));
    }
  }
);

// ---------- Slice (el estado) ----------

// Reemplaza en la lista la camiseta que tenga el mismo _id
const reemplazar = (lista, nueva) => lista.map((c) => (c._id === nueva._id ? nueva : c));

const camisetasSlice = createSlice({
  name: "camisetas",
  initialState: {
    publicas: [], // lo que muestra la página de inicio
    todas: [], // lo que muestra el panel privado
    status: "idle", // idle | loading | succeeded | failed (para las listas)
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Cargar listas
      .addCase(fetchPublicas.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPublicas.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.publicas = action.payload;
      })
      .addCase(fetchPublicas.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchTodas.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTodas.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.todas = action.payload;
      })
      .addCase(fetchTodas.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // Operaciones del CRUD: actualizan la lista del panel sin volver a pedirla
      .addCase(crearCamiseta.fulfilled, (state, action) => {
        state.todas.unshift(action.payload);
      })
      .addCase(editarCamiseta.fulfilled, (state, action) => {
        state.todas = reemplazar(state.todas, action.payload);
      })
      .addCase(darDeBaja.fulfilled, (state, action) => {
        state.todas = reemplazar(state.todas, action.payload);
      })
      .addCase(restaurarCamiseta.fulfilled, (state, action) => {
        state.todas = reemplazar(state.todas, action.payload);
      })
      .addCase(eliminarDefinitivo.fulfilled, (state, action) => {
        state.todas = state.todas.filter((c) => c._id !== action.payload);
      });
  },
});

export default camisetasSlice.reducer;
