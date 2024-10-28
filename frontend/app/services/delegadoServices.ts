import api from "../lib/axiosConfig";
import { Delegado } from "../types";

import { handleError } from "../utils/errorHandler";

export const fetchDelegados = async (): Promise<Delegado[]> => {
  try {
    const response = await api.get("/delegados");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteDelegado = async (id: number): Promise<void> => {
  try {
    await api.delete(`/delegados/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchDelegadoDetails = async (
  delegadoId: number
): Promise<Delegado> => {
  try {
    const response = await api.get(`/delegados/${delegadoId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Delegado;
  }
};

export const createDelegado = async (
  nombre: string,
  dni: string,
  telefono: string,
  semestre: string,
  email: string,
  estado: string
): Promise<void> => {
  try {
    await api.post("/delegados", {
      nombre,
      dni,
      telefono,
      semestre,
      email,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateDelegado = async (
  delegadoId: number,
  nombre: string,
  dni: string,
  telefono: string,
  semestre: string,
  email: string,
  estado: string
): Promise<void> => {
  try {
    await api.put(`/delegados/${delegadoId}`, {
      nombre,
      dni,
      telefono,
      semestre,
      email,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};
