import api from "../lib/axiosConfig";
import {
  MesaDeAyuda,
  MesaDeAyudaEstadoStats,
  MesaDeAyudaMesStats,
  MesaDeAyudaPrioridadStats,
  MesaDeAyudaResponse,
  MesaDeAyudaTecnicoStats,
} from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchMesaDeAyuda = async (
  page: number
): Promise<MesaDeAyudaResponse> => {
  try {
    const response = await api.get(`/mesa-de-ayuda?page=${page}`);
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

export const fetchMesaDeAyudaDetails = async (
  mesaDeAyudaId: number
): Promise<MesaDeAyuda> => {
  try {
    const response = await api.get(`/mesa-de-ayuda/${mesaDeAyudaId}`);
    return response.data;
  } catch (error) {
    handleError(error);

    return {} as MesaDeAyuda;
  }
};

export const deleteMesaDeAyuda = async (id: number): Promise<void> => {
  try {
    await api.delete(`/mesa-de-ayuda/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const createMesaDeAyuda = async (
  mesaDeAyuda: Partial<MesaDeAyuda>
): Promise<MesaDeAyuda> => {
  try {
    const response = await api.post("/mesa-de-ayuda", mesaDeAyuda);
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const updateMesaDeAyuda = async (
  mesaDeAyuda: MesaDeAyuda
): Promise<MesaDeAyuda> => {
  try {
    const { id_mesa_de_ayuda, ...data } = mesaDeAyuda; // Extrae el ID para usarlo en la URL
    const response = await api.put(`/mesa-de-ayuda/${id_mesa_de_ayuda}`, data);
    return response.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const fetchMesaDeAyudaByEstado = async (): Promise<
  MesaDeAyudaEstadoStats[]
> => {
  try {
    const response = await api.get(`estadistica/mesa-de-ayuda-estado`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchMesaDeAyudaByPrioridad = async (): Promise<
  MesaDeAyudaPrioridadStats[]
> => {
  try {
    const response = await api.get(`estadistica/mesa-de-ayuda-prioridad`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchMesaDeAyudaByTecnico = async (): Promise<
  MesaDeAyudaTecnicoStats[]
> => {
  try {
    const response = await api.get(`estadistica/mesa-de-ayuda-tecnico`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchMesaDeAyudaPorMes = async (): Promise<
  MesaDeAyudaMesStats[]
> => {
  try {
    const response = await api.get(
      `/estadistica/mesa-de-ayuda-solicitudes-mes`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
