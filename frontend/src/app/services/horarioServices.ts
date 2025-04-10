/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/src/app/lib/axiosConfig";
import {
  Horario,
  HorarioCargaDocenteStats,
  HorariosResponse,
} from "@/src/app/types/Horario";
import { handleError } from "@/src/app/utils/errorHandler";

export const fetchHorarios = async (
  page: number,
  searchField?: string,
  query?: string
): Promise<HorariosResponse> => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const params: { [key: string]: any } = { page };
    if (searchField && query) {
      params.field = searchField;
      params.search = query;
    }

    const response = await api.get("/horarios", { params });
    return response.data;
  } catch (error) {
    handleError(error);
    return {
      data: {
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
      },
      lastUpdated: "",
    };
  }
};

export const fetchHorariosActualizados = async (
  page: number,
  lastUpdate?: string
): Promise<HorariosResponse> => {
  try {
    const response = await api.get(`horarios-actualizados?page=${page}`, {
      params: lastUpdate ? { last_updated: lastUpdate } : {},
    });
    return {
      data: response.data.data,
      lastUpdated: response.data.lastUpdate,
    };
  } catch (error) {
    console.error("Error al cargar horarios actualizados:", error);
    handleError(error);
    return {
      data: {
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
      },
      lastUpdated: "",
    };
  }
};

export const fetchHorarioForUser = async (): Promise<Horario[]> => {
  try {
    const response = await api.get("/horario/list-horarios");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteHorario = async (id: number): Promise<void> => {
  try {
    await api.delete(`/horarios/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchHorarioDetails = async (
  horarioId: number
): Promise<Horario> => {
  try {
    const response = await api.get(`/horarios/${horarioId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Horario;
  }
};

export const createHorario = async (
  hora_inicio: string,
  hora_fin: string,
  link_meet: string,
  dia: string,
  id_aula: number,
  id_curso: number,
  id_docente: number,
  id_semestre: number,
  estado: string,
  modalidad: string
): Promise<void> => {
  try {
    await api.post("/horarios", {
      hora_inicio,
      hora_fin,
      link_meet,
      dia,
      id_aula,
      id_curso,
      id_docente,
      id_semestre,
      estado,
      modalidad,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    handleError(error);
    if (error.response.data.errors) {
      throw new Error(error.response.data.errors[0].message);
    }
  }
};

export const updateHorario = async (
  horarioId: number,
  hora_inicio: string,
  hora_fin: string,
  link_meet: string,
  dia: string,
  id_aula: number,
  id_curso: number,
  id_docente: number,
  id_semestre: number,
  estado: string,
  modalidad: string
): Promise<void> => {
  try {
    await api.put(`/horarios/${horarioId}`, {
      hora_inicio,
      hora_fin,
      link_meet,
      dia,
      id_aula,
      id_curso,
      id_docente,
      id_semestre,
      estado,
      modalidad,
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

export const fetchHorarioByDay = async (
  dia: string,
  page: number
): Promise<HorariosResponse[]> => {
  try {
    const response = await api.get(`/horario/${dia}?page=${page}`);
    return response.data.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCargaHorariaDocente = async (): Promise<
  HorarioCargaDocenteStats[]
> => {
  try {
    const response = await api.get("/estadistica/horarios-docente");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const handleMarcacion = async (horarioId: string, estado: string) => {
  try {
    await api.put(`/horarios/${horarioId}/update`, {
      estado,
    });
  } catch (error: any) {
    console.error(error);
  }
};

export const getHistorialMarcacionDocente = async (id_curso: string) => {
  try {
    const response = await api.get(`marcacion/historial/${id_curso}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const getUltimaMarcacionDocente = async (id_curso: string) => {
  try {
    const response = await api.get(`marcacion-ultima/historial/${id_curso}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return null;
  }
};
