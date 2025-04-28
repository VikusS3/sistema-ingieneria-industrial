import api from "../lib/axiosConfig";
import { AlumnosMat, AlumnosMatResponse } from "../types/AlumnosMat";

export const fetchAlumnosMat = async (): Promise<AlumnosMat[]> => {
  try {
    const response = await api.get<AlumnosMatResponse>("/alumnos-mat");
    // Convertir el objeto en un array de objetos AlumnosMat
    return Object.values(response.data);
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    return [];
  }
};

export const deleteAlumnosMat = async (cod_maestria: string) => {
  try {
    const response = await api.delete(`/alumnos-mat-delete/${cod_maestria}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting AlumnosMat:", error);
    throw error;
  }
};
