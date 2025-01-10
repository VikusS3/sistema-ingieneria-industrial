import api from "../lib/axiosConfig";
import { Preguntas } from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchPreguntas = async (): Promise<Preguntas[]> => {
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
): Promise<Preguntas[]> => {
  try {
    const response = await api.get(`/preguntas/formulario/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchDetailPregunta = async (id: number): Promise<Preguntas> => {
  try {
    const response = await api.get(`/preguntas/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Preguntas;
  }
};

export const createPregunta = async (
  formularioId: number,
  pregunta: string,
  tipo_pregunta: string,
  opciones: string,
  orden: number
): Promise<Preguntas> => {
  try {
    const response = await api.post("/preguntas", {
      formulario_id: formularioId,
      pregunta,
      tipo_pregunta,
      opciones: opciones.split(","),
      orden,
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Preguntas;
  }
};

export const updatePregunta = async (
  id: number,
  formularioId: number,
  pregunta: string,
  tipo_pregunta: string,
  opciones: string,
  orden: number
): Promise<Preguntas> => {
  try {
    const response = await api.put(`/preguntas/${id}`, {
      formularioId,
      pregunta,
      tipo_pregunta,
      opciones,
      orden,
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Preguntas;
  }
};

export const deletePregunta = async (id: number): Promise<Preguntas> => {
  try {
    const response = await api.delete(`/preguntas/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Preguntas;
  }
};
