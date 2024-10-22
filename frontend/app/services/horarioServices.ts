import api from "../lib/axiosConfig";
import { Horario } from "../types";

export const fetchHorarios = async (): Promise<Horario[]> => {
  const response = await api.get("/horarios");
  return response.data;
};

export const deleteHorario = async (id: number): Promise<void> => {
  await api.delete(`/horarios/${id}`);
};

export const fetchHorarioDetails = async (
  horarioId: number
): Promise<Horario> => {
  const response = await api.get(`/horarios/${horarioId}`);
  return response.data;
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
};
