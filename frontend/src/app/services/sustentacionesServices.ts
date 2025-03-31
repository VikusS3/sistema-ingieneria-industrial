import api from "@/src/app/lib/axiosConfig";
import {
  GradoSustentacionesStats,
  Sustentaciones,
  SustentacionesAnioStats,
  SustentacionesDocentesStats,
  SustentacionesMencionStats,
  SustentacionesResponse,
} from "@/src/app/types/Sustentaciones";
import { handleError } from "../utils/errorHandler";

export const fetchSustentaciones = async (
  page: number
): Promise<SustentacionesResponse> => {
  try {
    const response = await api.get(`/sustentaciones?page=${page}`);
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

export const fetchSustentacionAll = async (): Promise<Sustentaciones[]> => {
  try {
    const response = await api.get(`/sustentacion/all`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteSustentacion = async (id: number): Promise<void> => {
  try {
    await api.delete(`/sustentaciones/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchSustentacionDetails = async (
  sustentacionId: number
): Promise<Sustentaciones> => {
  try {
    const response = await api.get(`/sustentaciones/${sustentacionId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Sustentaciones;
  }
};

export const createSustentacion = async (
  nombre_sustentador: string,
  grado_sustentar: string,
  mencion: string,
  nombre_tesis: string,
  jurado_presidente: number,
  jurado_examinador_1: number,
  jurado_examinador_2: number,
  asesor: number,
  dia: string,
  hora: string,
  lugar: string,
  estado: string
): Promise<void> => {
  try {
    await api.post("/sustentaciones", {
      nombre_sustentador,
      grado_sustentar,
      mencion,
      nombre_tesis,
      jurado_presidente,
      jurado_examinador_1,
      jurado_examinador_2,
      asesor,
      dia,
      hora,
      lugar,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateSustentacion = async (
  sustentacionId: number,
  nombre_sustentador: string,
  grado_sustentar: string,
  mencion: string,
  nombre_tesis: string,
  jurado_presidente: number,
  jurado_examinador_1: number,
  jurado_examinador_2: number,
  asesor: number,
  dia: string,
  hora: string,
  lugar: string,
  estado: string
): Promise<void> => {
  try {
    await api.put(`/sustentaciones/${sustentacionId}`, {
      nombre_sustentador,
      grado_sustentar,
      mencion,
      nombre_tesis,
      jurado_presidente,
      jurado_examinador_1,
      jurado_examinador_2,
      asesor,
      dia,
      hora,
      lugar,
      estado,
    });
  } catch (error: unknown) {
    handleError(error);
  }
};

export const fetchSustentacionesByGradoChart = async (): Promise<
  GradoSustentacionesStats[]
> => {
  try {
    const response = await api.get(`/estadistica/sustentaciones-grado`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchSustentacionesByMencion = async (): Promise<
  SustentacionesMencionStats[]
> => {
  try {
    const response = await api.get(`/estadistica/sustentaciones-menciones`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchSustentacionesByAnio = async (): Promise<
  SustentacionesAnioStats[]
> => {
  try {
    const response = await api.get(`/estadistica/sustentaciones-anio`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchParticipacionDocentes = async (): Promise<
  SustentacionesDocentesStats[]
> => {
  try {
    const response = await api.get(
      `/estadistica/sustentaciones-participaciones`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
