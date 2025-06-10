/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "../lib/axiosConfig";
import { handleError } from "../utils/errorHandler";
import {
  AlumnosAsistenciaResponse,
  AlumnoAPI,
  AsistenciasPayload,
} from "../types/Asistensia";

export const getAlumnosConAsistencia = async (
  id_horario: string
): Promise<AlumnosAsistenciaResponse & { alumnos: AlumnoAPI[] }> => {
  try {
    const response = await api.get(
      `/asistencias/horario/${id_horario}/alumnos`
    );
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

export const registrarAsistencia = async (asistencia: AsistenciasPayload) => {
  try {
    const { data } = await api.post("/asistencias", asistencia);
    return data;
  } catch (error: any) {
    console.error("Error al registrar la asistencia:", error);
    throw error;
  }
};

export const actualizarAsistencia = async (
  id: number,
  asistencia: AsistenciasPayload
) => {
  try {
    const { data } = await api.put(`/asistencias/horario/${id}`, asistencia);
    return data;
  } catch (error: any) {
    console.error("Error al actualizar la asistencia:", error);
    throw error;
  }
};
