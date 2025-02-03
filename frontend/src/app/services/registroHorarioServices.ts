/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/src/app/lib/axiosConfig";
import { RegistroHorario, RegistroJustificacionesStats } from "@/src/app/types";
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
  id: number,
  semana: number
): Promise<RegistroHorario> => {
  try {
    const response = await api.get(`/registro-horarios/${id}/${semana}`);
    const data = Array.isArray(response.data)
      ? response.data[0]
      : response.data;

    if (!data) {
      throw new Error("Registro de horario not found");
    }

    return data;
  } catch (error) {
    handleError(error);
    throw new Error("Error fetching registro de horario details");
  }
};

export const updateJustificacion = async (
  registroId: number,
  semana: number,
  justificacion: string
): Promise<void> => {
  try {
    await api.put(`/registro-horarios/${registroId}/${semana}`, {
      justificacion,
    });
  } catch (error: any) {
    handleError(error);
    // Lanza una excepción para que `handleSubmit` lo capture y sepa que hubo un error.
    if (error.response) {
      const { status, data } = error.response;
      const errorMessage =
        data.message ||
        (data.errors ? JSON.stringify(data.errors) : "Error desconocido");
      throw new Error(`Error ${errorMessage} codigo: ${status}`);
    } else {
      throw new Error("No se pudo conectar con el servidor");
    }
  }
};

export const getCantidadJustificaciones =
  async (): Promise<RegistroJustificacionesStats> => {
    try {
      const response = await api.get(`/estadistica/justificaciones`);
      return response.data;
    } catch (error) {
      handleError(error);
      return {
        total_horarios: 0,
        horarios_con_justificacion: 0,
        horarios_sin_justificacion: 0,
      };
    }
  };
