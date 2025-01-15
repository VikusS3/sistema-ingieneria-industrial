import api from "../lib/axiosConfig";
import { handleError } from "../utils/errorHandler";
import { EstadisticasEncuestaResponse } from "../types";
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
