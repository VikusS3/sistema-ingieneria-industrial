import api from "@/src/app/lib/axiosConfig";
import { Pregunta } from "@/src/app/types/Pregunta";
import { handleError } from "@/src/app/utils/errorHandler";
export const fetchPreguntas = async (): Promise<Pregunta[]> => {
  try {
    const response = await api.get("/preguntas");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchPreguntasByFormulario = async (
  id: number
): Promise<Pregunta[]> => {
  try {
    const response = await api.get(`/preguntas/formulario/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchDetailPregunta = async (id: number): Promise<Pregunta> => {
  try {
    const response = await api.get(`/preguntas/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Pregunta;
  }
};

export const createPregunta = async (
  formularioId: number,
  pregunta: string,
  tipo_pregunta: string,
  opciones: (string | null)[],
  orden: number,
  pregunta_padre_id?: number,
  condiciones_visibilidad?: string[]
): Promise<void> => {
  try {
    const response = await api.post("/preguntas", {
      formulario_id: formularioId,
      pregunta,
      tipo_pregunta,
      opciones,
      orden,
      pregunta_padre_id,
      condiciones_visibilidad,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const updatePregunta = async (
  id: number,
  formularioId: number,
  pregunta: string,
  tipo_pregunta: string,
  opciones: (string | null)[],
  orden: number,
  pregunta_padre_id?: number,
  condiciones_visibilidad?: string[]
): Promise<void> => {
  try {
    const response = await api.put(`/preguntas/${id}`, {
      formularioId,
      pregunta,
      tipo_pregunta,
      opciones,
      orden,
      pregunta_padre_id,
      condiciones_visibilidad,
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const deletePregunta = async (id: number): Promise<Pregunta> => {
  try {
    const response = await api.delete(`/preguntas/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Pregunta;
  }
};
