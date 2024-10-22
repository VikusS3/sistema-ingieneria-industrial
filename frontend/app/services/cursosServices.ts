import api from "../lib/axiosConfig";
import { Curso } from "../types";

export const fetchCursos = async (): Promise<Curso[]> => {
  const response = await api.get("/cursos");
  return response.data;
};

export const deleteCurso = async (id: number): Promise<void> => {
  await api.delete(`/cursos/${id}`);
};

export const fetchCursoDetails = async (cursoId: number): Promise<Curso> => {
  const response = await api.get(`/cursos/${cursoId}`);
  return response.data;
};

export const createCurso = async (
  nombre: string,
  ciclo: string,
  seccion: string,
  creditaje: number,
  id_programa: number,
  id_delegado: number
): Promise<void> => {
  await api.post("/cursos", {
    nombre,
    ciclo,
    seccion,
    creditaje,
    id_programa,
    id_delegado,
  });
};

export const updateCurso = async (
  cursoId: number,
  nombre: string,
  ciclo: string,
  seccion: string,
  creditaje: number,
  id_programa: number,
  id_delegado: number
): Promise<void> => {
  await api.put(`/cursos/${cursoId}`, {
    nombre,
    ciclo,
    seccion,
    creditaje,

    id_programa,
    id_delegado,
  });
};
