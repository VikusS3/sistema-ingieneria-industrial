import api from "../lib/axiosConfig";
import { Programa } from "../types";

export const fetchProgramas = async (): Promise<Programa[]> => {
  const response = await api.get("/programas");
  return response.data;
};

export const deletePrograma = async (id: number): Promise<void> => {
  await api.delete(`/programas/${id}`);
};

export const fetchProgramaDetails = async (
  programaId: number
): Promise<Programa> => {
  const response = await api.get(`/programas/${programaId}`);
  return response.data;
};

export const createPrograma = async (
  codigo: string,
  nombre: string,
  descripcion: string
): Promise<void> => {
  await api.post("/programas", { codigo, nombre, descripcion });
};

export const updatePrograma = async (
  programaId: number,
  codigo: string,
  nombre: string,
  descripcion: string
): Promise<void> => {
  await api.put(`/programas/${programaId}`, { codigo, nombre, descripcion });
};
