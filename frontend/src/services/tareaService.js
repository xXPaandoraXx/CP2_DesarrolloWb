import api from "./api";

export const listarTareas = async () => {
  const { data } = await api.get("/tareas");
  return data;
};

export const obtenerTarea = async (id) => {
  const { data } = await api.get(`/tareas/${id}`);
  return data;
};

export const crearTarea = async (tarea) => {
  const { data } = await api.post("/tareas", tarea);
  return data;
};

export const actualizarTarea = async (id, cambios) => {
  const { data } = await api.put(`/tareas/${id}`, cambios);
  return data;
};

export const eliminarTarea = async (id) => {
  const { data } = await api.delete(`/tareas/${id}`);
  return data;
};
