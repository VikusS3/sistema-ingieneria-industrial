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
