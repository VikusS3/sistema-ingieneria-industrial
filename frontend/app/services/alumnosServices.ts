import api from "../lib/axiosConfig";
import { AlumnosInscritos, AlumnosInscritosResponse } from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchAlumnosInscritos = async (
  page: number
): Promise<AlumnosInscritosResponse> => {
  try {
    const response = await api.get(`/alumnos-inscritos?page=${page}`);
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
