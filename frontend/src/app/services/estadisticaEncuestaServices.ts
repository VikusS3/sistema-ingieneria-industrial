import api from "@/src/app/lib/axiosConfig";
import { handleError } from "@/src/app/utils/errorHandler";
import {
  EstadisticasEncuestaResponse,
  EstadisticaDesempenoDocente,
} from "@/src/app/types";

export const obtenerEstadisticasEncuesta = async (
  formularioid: number
): Promise<EstadisticasEncuestaResponse> => {
  try {
    const response = await api.get(`/estadistica-encuestas/${formularioid}`);
    return response.data;
  } catch (error) {
    console.error(error);
    handleError(error);
    throw error; // Ensure the error is propagated
  }
};

export const obtenerEstadisticaDesempenoDocente = async (
  formularioid: number
): Promise<EstadisticaDesempenoDocente> => {
  try {
    const response = await api.get(
      `/respuestas/formulario-desempeno/${formularioid}`
    );
    return response.data;
  } catch (error) {
    console.error(error);
    handleError(error);
    throw error; // Ensure the error is propagated
  }
};
