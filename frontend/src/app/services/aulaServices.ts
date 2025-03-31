// frontend/app/services/aulaServices.ts
import api from "@/src/app/lib/axiosConfig";
import { Aula } from "@/src/app/types/Aula";

import { handleError } from "@/src/app/utils/errorHandler";

export const fetchAulas = async (): Promise<Aula[]> => {
  try {
    const response = await api.get("/aulas");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

// Función para eliminar un aula
export const deleteAula = async (id: number): Promise<void> => {
  try {
    await api.delete(`/aulas/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchAulaDetails = async (aulaId: number): Promise<Aula> => {
  try {
    const response = await api.get(`/aulas/${aulaId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Aula;
  }
};

export const createAula = async (
  nombre: string,
  capacidad: number
): Promise<void> => {
  try {
    await api.post("/aulas", { nombre, capacidad });
  } catch (error) {
    handleError(error);
  }
};

export const updateAula = async (
  aulaId: number,
  nombre: string,
  capacidad: number
): Promise<void> => {
  try {
    await api.put(`/aulas/${aulaId}`, { nombre, capacidad });
  } catch (error) {
    handleError(error);
  }
};
