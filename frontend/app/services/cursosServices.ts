import api from "../lib/axiosConfig";
import { Curso } from "../types";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const handleError = (error: any) => {
  if (error.response) {
    console.error(
      `Error ${error.response.status}: ${error.response.data.message}`
    );
    throw new Error(
      `Error ${error.response.status}: ${error.response.data.message}`
    );
  } else if (error.request) {
    console.error("No se pudo conectar con el servidor");
    throw new Error("No se pudo conectar con el servidor");
  } else {
    console.error(`Error: ${error.message}`);
    throw new Error(`Error: ${error.message}`);
  }
};

export const fetchCursos = async (): Promise<Curso[]> => {
  try {
    const response = await api.get("/cursos");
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
