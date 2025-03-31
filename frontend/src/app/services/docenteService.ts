import api from "@/src/app/lib/axiosConfig";
import {
  Docente,
  DocenteGradoStats,
  DocenteResponse,
  DocenteContratoStats,
  DocenteCurso,
} from "@/src/app/types/Docente";
import { handleError } from "@/src/app/utils/errorHandler";

export const fetchDocentes = async (page: number): Promise<DocenteResponse> => {
  try {
    const response = await api.get(`/docentes?page=${page}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {
      current_page: 1,
      data: [],
      first_page_url: "",
      from: 0,
      last_page: 0,
      last_page_url: "",
      links: [],
      next_page_url: null,
      path: "",
      per_page: 10,
      prev_page_url: null,
      to: 0,
      total: 0,
    };
  }
};

export const fetchDocentesForUsers = async (): Promise<Docente[]> => {
  try {
    const response = await api.get("docente/list-docentes");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fectchCursosDocente = async (
  id: number
): Promise<DocenteCurso> => {
  try {
    const response = await api.get(`/docentes/${id}/cursos`);
    return response.data;
  } catch (error) {
    handleError(error);
    throw new Error("Error fetching docente cursos");
  }
};

export const deleteDocente = async (id: number): Promise<void> => {
  try {
    await api.delete(`/docentes/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchDocenteDetails = async (
  docenteId: number
): Promise<Docente> => {
  try {
    const response = await api.get(`/docentes/${docenteId}`);
    return response.data;
  } catch (error) {
    handleError(error);

    return {} as Docente;
  }
};

export const createDocente = async (
  nombre: string,
  apellido: string,
  biografia: string,
  dni: string,
  grado_academico: string,
  telefono: string,
  cumpleanios: string,
  email: string,
  contrato: string,
  estado: string
): Promise<void> => {
  try {
    await api.post("/docentes", {
      nombre,
      apellido,
      biografia,
      dni,
      grado_academico,
      telefono,
      cumpleanios,
      email,
      contrato,
      estado,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    handleError(error);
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

export const updateDocente = async (
  docenteId: number,
  nombre: string,
  apellido: string,
  biografia: string,
  dni: string,
  grado_academico: string,
  telefono: string,
  cumpleanios: string,
  email: string,
  contrato: string,
  estado: string
): Promise<void> => {
  try {
    await api.put(`/docentes/${docenteId}`, {
      nombre,
      apellido,
      biografia,
      dni,
      grado_academico,
      telefono,
      cumpleanios,
      email,
      contrato,
      estado,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    handleError(error); // Maneja y muestra el error.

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

export const fetchDocentesActivos = async (): Promise<Docente[]> => {
  try {
    const response = await api.get("/docente/activos-list");
    const { data } = response.data;
    return data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchDocentePorGradoChart = async (): Promise<
  DocenteGradoStats[]
> => {
  try {
    const response = await api.get("/estadistica/docentes-grado");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchDocentePorContratoChart = async (): Promise<
  DocenteContratoStats[]
> => {
  try {
    const response = await api.get("/estadistica/docentes-contrato");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
