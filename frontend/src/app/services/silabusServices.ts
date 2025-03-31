// frontend/app/services/silabusServices.ts
import api from "@/src/app/lib/axiosConfig";
import {
  Silabus,
  SilabusPdf,
  SIlabusProgramaStats,
  SilabusResponse,
  SilabusSemestreStats,
} from "@/src/app/types/Silabus";
import { handleError } from "../utils/errorHandler";

export const fetchSilabus = async (page: number): Promise<SilabusResponse> => {
  try {
    const response = await api.get(`/silabus?page=${page}`);
    const { data } = response.data;
    return data;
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

export const fetchSilabusForUsers = async (): Promise<Silabus[]> => {
  try {
    const response = await api.get("/silabu/list-silabus");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteSilabus = async (id: number): Promise<void> => {
  try {
    await api.delete(`/silabus/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchSilabusDetails = async (
  silabusId: number
): Promise<SilabusPdf> => {
  try {
    const response = await api.get(`/silabus/${silabusId}`);
    const { data, pdf_url } = response.data;
    return { ...data, pdf_url };
  } catch (error) {
    handleError(error);
    return {} as SilabusPdf;
  }
};

export const createSilabus = async (data: FormData): Promise<void> => {
  try {
    await api.post("/silabus", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateSilabus = async (
  id_silabus: number,
  data: FormData
): Promise<void> => {
  try {
    await api.put(`/silabus/${id_silabus}`, data, {});
  } catch (error) {
    handleError(error);
  }
};

export const updateSilabusPdf = async (
  id_silabus: number,
  data: FormData
): Promise<void> => {
  try {
    await api.put(`/silabus/${id_silabus}/pdf`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (error) {
    handleError(error);
  }
};

export const fetchSilabusSemestre = async (): Promise<
  SilabusSemestreStats[]
> => {
  try {
    const response = await api.get("/estadistica/silabus-semestre");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchSilabusPrograma = async (): Promise<
  SIlabusProgramaStats[]
> => {
  try {
    const response = await api.get("/estadistica/silabus-programa");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
