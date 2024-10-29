import api from "../lib/axiosConfig";
import { Horario } from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchHorarios = async (): Promise<Horario[]> => {
  try {
    const response = await api.get("/horarios");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteHorario = async (id: number): Promise<void> => {
  try {
    await api.delete(`/horarios/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchHorarioDetails = async (
  horarioId: number
): Promise<Horario> => {
  try {
    const response = await api.get(`/horarios/${horarioId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Horario;
  }
};

export const createHorario = async (
  hora_inicio: string,
  hora_fin: string,
  dia: string,
  id_aula: number,
  id_curso: number,
  id_docente: number,
  id_semestre: number,
  estado: string,
  modalidad: string
): Promise<void> => {
  try {
    await api.post("/horarios", {
      hora_inicio,
      hora_fin,
      dia,
      id_aula,
      id_curso,
      id_docente,
      id_semestre,
      estado,
      modalidad,
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateHorario = async (
  horarioId: number,
  hora_inicio: string,
  hora_fin: string,
  dia: string,
  id_aula: number,
  id_curso: number,
  id_docente: number,
  id_semestre: number,
  estado: string,
  modalidad: string
): Promise<void> => {
  try {
    await api.put(`/horarios/${horarioId}`, {
      hora_inicio,
      hora_fin,
      dia,
      id_aula,
      id_curso,
      id_docente,
      id_semestre,
      estado,
      modalidad,
    });
  } catch (error) {
    handleError(error);
  }
};

export const fetchHorarioByDay = async (dia: string): Promise<Horario[]> => {
  try {
    const response = await api.get(`/horario/${dia}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
