// frontend/app/services/aulaServices.ts
import api from "@/app/lib/axiosConfig";
import { Aula } from "@/app/types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handleError = (error: any) => {
  if (error.response) {
    console.error(
      `Error ${error.response.status}: ${error.response.data.message}`
    );
    throw new Error(
      `Error ${error.response.status}: ${error.response.data.message}`
    );
  } else if (error.request) {
    console.error("No se pudo conectar con el servidor");
    throw new Error("No se pudo conectar con el servidor");
  } else {
    console.error(`Error: ${error.message}`);
    throw new Error(`Error: ${error.message}`);
  }
};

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
