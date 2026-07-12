import api from "./api";

export const registrar = async ({ nombre, email, password }) => {
  const { data } = await api.post("/auth/register", { nombre, email, password });
  return data;
};

export const iniciarSesion = async ({ email, password }) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data;
};

export const obtenerPerfil = async () => {
  const { data } = await api.get("/auth/perfil");
  return data;
};
