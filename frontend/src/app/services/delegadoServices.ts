import api from "@/src/app/lib/axiosConfig";
import { Delegado, DelegadoSemestreStats } from "@/src/app/types/Delegado";

import { handleError } from "@/src/app/utils/errorHandler";

export const fetchDelegados = async (): Promise<Delegado[]> => {
  try {
    const response = await api.get(`/delegados`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchDelegadosForUser = async (): Promise<Delegado[]> => {
  try {
    const response = await api.get("/delegado/list-delegados");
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
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    handleError(error);
    if (error.response) {
      const { status, data } = error.response;
      const errorMessage =
        data.message ||
        (data.errors ? JSON.stringify(data.errors) : "Error desconocido");
      throw new Error(`Error ${errorMessage} codigo de error: ${status}`);
    } else {
      throw new Error("No se pudo conectar con el servidor");
    }
  }
};

export const fetchDelegadosActivos = async (): Promise<Delegado[]> => {
  try {
    const response = await api.get("/delegado/activos-list");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchDelegadoPorSemestre = async (): Promise<
  DelegadoSemestreStats[]
> => {
  try {
    const response = await api.get("/estadistica/delegado-semestre");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
