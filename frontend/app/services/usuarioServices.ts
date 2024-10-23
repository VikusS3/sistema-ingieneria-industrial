import api from "../lib/axiosConfig";
import { Usuario } from "../types";

export const fetchUsuarios = async (): Promise<Usuario[]> => {
  const { data } = await api.get("/usuarios");
  return data;
};

export const deleteUsuario = async (id: number): Promise<void> => {
  await api.delete(`/usuarios/${id}`);
};

export const fetchUsuarioDetails = async (
  usuarioId: number
): Promise<Usuario> => {
  const { data } = await api.get(`/usuarios/${usuarioId}`);
  return data;
};

export const createUsuario = async (
  nombre: string,
  apellido: string,
  email: string,
  password: string,
  rol: string,
  estado: string
): Promise<void> => {
  await api.post("/usuarios", {
    nombre,
    apellido,
    email,
    password,
    rol,
    estado,
  });
};

export const updateUsuario = async (
  usuarioId: number,
  nombre: string,
  apellido: string,
  email: string,
  password: string,
  rol: string,
  estado: string
): Promise<void> => {
  await api.put(`/usuarios/${usuarioId}`, {
    nombre,
    apellido,
    email,
    password,
    rol,
    estado,
  });
};
