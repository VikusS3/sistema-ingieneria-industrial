import api from "../lib/axiosConfig";
import { AlumnosMatriculados } from "../types/AlumnosMatriculados";
import { handleError } from "../utils/errorHandler";

export const fetchAlumnosMatriculados = async (): Promise<
  AlumnosMatriculados[]
> => {
  try {
    const response = await api.get(`/alumnos-matriculados`);
    console.log("Response data:", response.data); // Log the response data
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteAlumnosMatriculadosSemestre = async (
  semestre: string
): Promise<void> => {
  try {
    await api.delete(`/matriculados-semestre-delete/${semestre}`);
  } catch (error) {
    handleError(error);
  }
};
