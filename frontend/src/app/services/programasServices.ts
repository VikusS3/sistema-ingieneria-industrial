import api from "@/src/app/lib/axiosConfig";
import { Programa } from "@/src/app/types/Programa";
import { handleError } from "@/src/app/utils/errorHandler";

export const fetchProgramas = async (): Promise<Programa[]> => {
  try {
    const response = await api.get("/programas");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deletePrograma = async (id: number): Promise<void> => {
  try {
    await api.delete(`/programas/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchProgramaDetails = async (
  programaId: number
): Promise<Programa> => {
  try {
    const response = await api.get(`/programas/${programaId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Programa;
  }
};

export const createPrograma = async (
  codigo: string,
  nombre: string,
  descripcion: string
): Promise<void> => {
  try {
    await api.post("/programas", { codigo, nombre, descripcion });
  } catch (error) {
    handleError(error);
  }
};

export const updatePrograma = async (
  programaId: number,
  codigo: string,
  nombre: string,
  descripcion: string
): Promise<void> => {
  try {
    await api.put(`/programas/${programaId}`, { codigo, nombre, descripcion });
  } catch (error) {
    handleError(error);
  }
};
