import api from "../lib/axiosConfig";
import { Delegado } from "../types";

export const fetchDelegados = async (): Promise<Delegado[]> => {
  const response = await api.get("/delegados");
  return response.data;
};

export const deleteDelegado = async (id: number): Promise<void> => {
  await api.delete(`/delegados/${id}`);
};

export const fetchDelegadoDetails = async (
  delegadoId: number
): Promise<Delegado> => {
  const response = await api.get(`/delegados/${delegadoId}`);
  return response.data;
};

export const createDelegado = async (
  nombre: string,
  dni: string,
  telefono: string,
  semestre: string,
  email: string
): Promise<void> => {
  await api.post("/delegados", { nombre, dni, telefono, semestre, email });
};

export const updateDelegado = async (
  delegadoId: number,
  nombre: string,
  dni: string,
  telefono: string,
  semestre: string,
  email: string
): Promise<void> => {
  await api.put(`/delegados/${delegadoId}`, {
    nombre,
    dni,
    telefono,
    semestre,
    email,
  });
};
