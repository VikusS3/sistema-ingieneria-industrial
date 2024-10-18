// frontend/app/services/aulaServices.ts
import api from "@/app/lib/axiosConfig";
import { Aula } from "@/app/types";

export const fetchAulas = async (): Promise<Aula[]> => {
  const response = await api.get("/aulas");
  return response.data;
};

// Función para eliminar un aula
export const deleteAula = async (id: number): Promise<void> => {
  await api.delete(`/aulas/${id}`);
};

export const fetchAulaDetails = async (aulaId: number): Promise<Aula> => {
  const response = await api.get(`/aulas/${aulaId}`);
  return response.data;
};

export const createAula = async (
  nombre: string,
  capacidad: number
): Promise<void> => {
  await api.post("/aulas", { nombre, capacidad });
};

export const updateAula = async (
  aulaId: number,
  nombre: string,
  capacidad: number
): Promise<void> => {
  await api.put(`/aulas/${aulaId}`, { nombre, capacidad });
};
