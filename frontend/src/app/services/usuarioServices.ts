import api from "@/src/app/lib/axiosConfig";
import { Usuario } from "@/src/app/types/Usuario";
import { handleError } from "../utils/errorHandler";

export const fetchUsuarios = async (): Promise<Usuario[]> => {
  try {
    const response = await api.get("/usuarios");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteUsuario = async (id: number): Promise<void> => {
  try {
    await api.delete(`/usuarios/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchUsuarioDetails = async (
  usuarioId: number
): Promise<Usuario> => {
  try {
    const response = await api.get(`/usuarios/${usuarioId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Usuario;
  }
};

export const createUsuario = async (
  nombre: string,
  apellido: string,
  correo: string,
  dni: string,
  rol: string,
  estado: string
): Promise<void> => {
  try {
    await api.post("/usuarios", {
      nombre,
      apellido,
      correo,
      dni,
      rol,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateUsuario = async (
  usuarioId: number,
  nombre: string,
  apellido: string,
  correo: string,
  dni: string,
  rol: string,
  estado: string
): Promise<void> => {
  try {
    await api.put(`/usuarios/${usuarioId}`, {
      nombre,
      apellido,
      correo,
      dni,
      rol,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};
