import api from "../lib/axiosConfig";
import { Silabus, SilabusResponse } from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchSilabus = async (page: number): Promise<SilabusResponse> => {
  try {
    const response = await api.get(`/silabus?page=${page}`);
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

export const deleteSilabus = async (id: number): Promise<void> => {
  try {
    await api.delete(`/silabus/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchSilabusDetails = async (
  silabusId: number
): Promise<Silabus> => {
  try {
    const response = await api.get(`/silabus/${silabusId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Silabus;
  }
};

export const createSilabus = async (
  id_docente: number,
  id_semestre: number,
  id_programa: number,
  id_curso: number,
  pdf: string,
  entregado: boolean
): Promise<void> => {
  try {
    await api.post("/silabus", {
      id_docente,
      id_semestre,
      id_programa,
      id_curso,
      pdf,
      entregado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateSilabus = async (
  id_silabus: number,
  id_docente: number,
  id_semestre: number,
  id_programa: number,
  id_curso: number,
  pdf: string,
  entregado: boolean
): Promise<void> => {
  try {
    await api.put(`/silabus/${id_silabus}`, {
      id_docente,
      id_semestre,
      id_programa,
      id_curso,
      pdf,
      entregado,
    });
  } catch (error) {
    handleError(error);
  }
};
