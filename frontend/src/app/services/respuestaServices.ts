import api from "@/src/app/lib/axiosConfig";
import { FormularioPregunta } from "@/src/app/types/Formulario";
import { handleError } from "../utils/errorHandler";
export const formulariosPreguntas = async (
  id: number
): Promise<FormularioPregunta[]> => {
  try {
    const response = await api.get(`/formularios-preguntas/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const storeRespuestas = async (payload: {
  formulario_id: number;
  nombre_encuestado: string;
  correo_encuestado: string;
  respuestas: { pregunta_id: number; respuesta: string }[];
}): Promise<void> => {
  try {
    await api.post("/respuestas/store", payload);
  } catch (error) {
    handleError(error);
  }
};
