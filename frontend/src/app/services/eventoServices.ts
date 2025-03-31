/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/src/app/lib/axiosConfig";
import {
  EventosResponse,
  Eventos,
  EventosTipoStats,
  EventosAnioStats,
  EventosMesStats,
} from "@/src/app/types/Eventos";
import { handleError } from "@/src/app/utils/errorHandler";

export const fetchEventos = async (page: number): Promise<EventosResponse> => {
  try {
    const response = await api.get(`/eventos?page=${page}`);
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

export const fetchEventosAll = async (): Promise<Eventos[]> => {
  try {
    const response = await api.get("/evento/all");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchEventosForUser = async (): Promise<Eventos[]> => {
  try {
    const response = await api.get("/evento/list-eventos");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteEvento = async (id: number): Promise<void> => {
  try {
    await api.delete(`/eventos/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchEventoDetails = async (
  eventoId: number
): Promise<Eventos> => {
  try {
    const response = await api.get(`/eventos/${eventoId}`);
    return response.data;
  } catch (error) {
    handleError(error);

    return {} as Eventos;
  }
};

export const createEvento = async (
  tipo: string,
  nombre: string,
  dia: string,
  hora: string,
  lugar: string,
  ponentes: string,
  detalles: string,
  estado: string
): Promise<void> => {
  try {
    await api.post("/eventos", {
      tipo,
      nombre,
      dia,
      hora,
      lugar,
      ponentes,
      detalles,
      estado,
    });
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

export const updateEvento = async (
  eventoId: number,
  tipo: string,
  nombre: string,
  dia: string,
  hora: string,
  lugar: string,
  ponentes: string,
  detalles: string,
  estado: string
): Promise<void> => {
  try {
    await api.put(`/eventos/${eventoId}`, {
      tipo,
      nombre,
      dia,
      hora,
      lugar,
      ponentes,
      detalles,
      estado,
    });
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

// Funciones para obtener estadisticas
export const getEventosByTipoChart = async (): Promise<EventosTipoStats[]> => {
  try {
    const response = await api.get("/estadistica/eventos-tipo");
    return response.data;
  } catch (error) {
    handleError(error);
    return [] as EventosTipoStats[];
  }
};

export const getEventoByAnioChart = async (): Promise<EventosAnioStats[]> => {
  try {
    const response = await api.get("/estadistica/eventos-anio");
    return response.data;
  } catch (error) {
    handleError(error);
    return [] as EventosAnioStats[];
  }
};

export const getEventoByMonthChart = async (): Promise<EventosMesStats[]> => {
  try {
    const response = await api.get("/estadistica/eventos-mes");
    return response.data;
  } catch (error) {
    handleError(error);
    return [] as EventosMesStats[];
  }
};
