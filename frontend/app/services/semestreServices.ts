import api from "../lib/axiosConfig";
import { Semestre } from "../types";

export const fetchSemestres = async (): Promise<Semestre[]> => {
  const { data } = await api.get("/semestres");
  return data;
};

export const deleteSemestre = async (id: number): Promise<void> => {
  await api.delete(`/semestres/${id}`);
};

export const fetchSemestreDetails = async (
  semestreId: number
): Promise<Semestre> => {
  const { data } = await api.get(`/semestres/${semestreId}`);
  return data;
};

export const createSemestre = async (
  nombre: string,
  fecha_inicio: string,
  fecha_fin: string
): Promise<void> => {
  await api.post("/semestres", { nombre, fecha_inicio, fecha_fin });
};

export const updateSemestre = async (
  semestreId: number,
  nombre: string,
  fecha_inicio: string,
  fecha_fin: string
): Promise<void> => {
  await api.put(`/semestres/${semestreId}`, {
    nombre,
    fecha_inicio,
    fecha_fin,
  });
};
