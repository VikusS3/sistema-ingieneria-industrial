import api from "@/src/app/lib/axiosConfig";
import { handleError } from "@/src/app/utils/errorHandler";
import {
  EstadisticasGenerales,
  EstadisticasPorPrograma,
} from "../types/EncuestaEstadisticas";

export const fetchEstadisticasGenerales = async (
  formularioId: number
): Promise<EstadisticasGenerales> => {
  try {
    const response = await api.get(
      `/estadistica/encuestas/estadisticas-generales/${formularioId}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const getEstadisticasPorProgramaGeneral = async (
  formularioId: number
): Promise<EstadisticasPorPrograma[]> => {
  try {
    const response = await api.get(
      `estadistica/encuestas/estadisticas-por-programa/${formularioId}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};
