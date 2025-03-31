import api from "@/src/app/lib/axiosConfig";
import {
  Curso,
  CursoDelegadoStats,
  CursoProgramaStats,
  CursoResponse,
} from "@/src/app/types/Curso";

import { handleError } from "@/src/app/utils/errorHandler";

export const fetchCursos = async (page: number): Promise<CursoResponse> => {
  try {
    const response = await api.get(`/cursos?page=${page}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as CursoResponse;
  }
};

export const fetchCursosForUser = async (): Promise<Curso[]> => {
  try {
    const response = await api.get(`/curso/list-cursos`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCursosAll = async (): Promise<Curso[]> => {
  try {
    const response = await api.get("/curso/all-cursos");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteCurso = async (id: number): Promise<void> => {
  try {
    await api.delete(`/cursos/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchCursoDetails = async (cursoId: number): Promise<Curso> => {
  try {
    const response = await api.get(`/cursos/${cursoId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Curso;
  }
};

export const createCurso = async (
  nombre: string,
  ciclo: string,
  seccion: string,
  creditaje: number,
  id_programa: number,
  id_delegado: number
): Promise<void> => {
  try {
    await api.post("/cursos", {
      nombre,
      ciclo,
      seccion,
      creditaje,
      id_programa,
      id_delegado,
    });
  } catch (error) {
    handleError(error);
  }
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
  try {
    await api.put(`/cursos/${cursoId}`, {
      nombre,
      ciclo,
      seccion,
      creditaje,
      id_programa,
      id_delegado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const fetchCursosPorPrograma = async (): Promise<
  CursoProgramaStats[]
> => {
  try {
    const response = await api.get("/estadistica/cursos-programa");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCursosPorDelegado = async (): Promise<
  CursoDelegadoStats[]
> => {
  try {
    const response = await api.get("/estadistica/cursos-delegado");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
