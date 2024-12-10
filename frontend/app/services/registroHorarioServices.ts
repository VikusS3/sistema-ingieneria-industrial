import api from "../lib/axiosConfig";
import { RegistroHorario } from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchRegistroHorario = async (): Promise<RegistroHorario[]> => {
  try {
    const response = await api.get(`/registro-horarios`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchRegistroHorarioDetails = async (
  id: number
): Promise<RegistroHorario> => {
  try {
    const response = await api.get(`/registro-horarios/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    throw new Error("Error fetching registro de horario details");
  }
};

export const updateJustificacion = async (
  horarioId: number,
  justificacion: string
): Promise<void> => {
  try {
    await api.patch(
      `/registro-horarios/horario/${horarioId}/justificacion`,
      justificacion
    );
  } catch (error) {
    handleError(error);
  }
};
