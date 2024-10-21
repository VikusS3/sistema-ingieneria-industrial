import api from "../lib/axiosConfig";
import { Docente } from "../types";

export const fetchDocentes = async (): Promise<Docente[]> => {
  const response = await api.get("/docentes");
  return response.data;
};

export const deleteDocente = async (id: number): Promise<void> => {
  await api.delete(`/docentes/${id}`);
};

export const fetchDocenteDetails = async (
  docenteId: number
): Promise<Docente> => {
  const response = await api.get(`/docentes/${docenteId}`);
  return response.data;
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
};
