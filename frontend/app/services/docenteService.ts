import { toast } from "sonner";
import api from "../lib/axiosConfig";
import { Docente, DocenteResponse } from "../types";
import { handleError } from "../utils/errorHandler";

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
      estado,
    });
  } catch (error) {
    handleError(error);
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
      estado,
    });
  } catch (error: any) {
    if (error.response) {
      const { status, data } = error.response;
      const errorMessage =
        data.message ||
        (data.errors ? JSON.stringify(data.errors) : "Error desconocido");
      toast.error(`Error ${status}: ${errorMessage}`);
    } else {
      toast.error("No se pudo conectar con el servidor");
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
