import api from "../lib/axiosConfig";
import { Encuesta } from "../types/Encuesta";
import { handleError } from "../utils/errorHandler";

export const fetchEncuestas = async (): Promise<Encuesta[]> => {
  try {
    const response = await api.get(`/encuestas`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchEncuestaFormulario = async (
  formularioId: number
): Promise<Encuesta[]> => {
  try {
    const response = await api.get(
      `/encuestas/listar-por-formulario?formulario_id=${formularioId}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchDocentesEncuesta = async (): Promise<string[]> => {
  try {
    const response = await api.get(`/encuestas/listar-docentes`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
