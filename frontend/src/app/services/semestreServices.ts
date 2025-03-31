import api from "@/src/app/lib/axiosConfig";
import { Semestre } from "@/src/app/types/Semestre";
import { handleError } from "../utils/errorHandler";

export const fetchSemestres = async (): Promise<Semestre[]> => {
  try {
    const response = await api.get("/semestres");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteSemestre = async (id: number): Promise<void> => {
  try {
    await api.delete(`/semestres/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchSemestreDetails = async (
  semestreId: number
): Promise<Semestre> => {
  try {
    const response = await api.get(`/semestres/${semestreId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Semestre;
  }
};

export const createSemestre = async (
  nombre: string,
  fecha_inicio: string,
  fecha_fin: string,
  estado: string
): Promise<void> => {
  try {
    await api.post("/semestres", { nombre, fecha_inicio, fecha_fin, estado });
  } catch (error) {
    handleError(error);
  }
};

export const updateSemestre = async (
  semestreId: number,
  nombre: string,
  fecha_inicio: string,
  fecha_fin: string,
  estado: string
): Promise<void> => {
  try {
    await api.put(`/semestres/${semestreId}`, {
      nombre,
      fecha_inicio,
      fecha_fin,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};
