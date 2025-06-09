/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "../lib/axiosConfig";
import { handleError } from "../utils/errorHandler";
import { AlumnosAsistencia, Alumno, Asistencia } from "../types/Asistensia";

export const getAlumnosConAsistencia = async (
  id_horario: string
): Promise<AlumnosAsistencia & { alumnos: Alumno[] }> => {
  try {
    const response = await api.get(`/asistencia/horario/${id_horario}/alumnos`);
    return response.data;
  } catch (error: any) {
    handleError(error);
    return {
      curso: "",
      ciclo: "",
      seccion: "",
      alumnos: [],
      id_horario: 0,
    };
  }
};

export const registrarAsistencia = async (asistencia: Asistencia) => {
  try {
    const { data } = await api.post("/asistencia", asistencia);
    return data;
  } catch (error: any) {
    console.error("Error al registrar la asistencia:", error);
    throw error;
  }
};

export const actualizarAsistencia = async (
  id: number,
  asistencia: Asistencia
) => {
  try {
    const { data } = await api.put(`/asistencia/${id}`, asistencia);
    return data;
  } catch (error: any) {
    console.error("Error al actualizar la asistencia:", error);
    throw error;
  }
};
