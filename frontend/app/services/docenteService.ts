import api from "../lib/axiosConfig";
import { Docente } from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchDocentes = async (): Promise<Docente[]> => {
  try {
    const response = await api.get("/docentes");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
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
  } catch (error) {
    handleError(error);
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
