import api from "../lib/axiosConfig";
import {
  AlumnosInscritos,
  PostulanteProgramaStats,
  PostulanteSemestreStats,
} from "../types";
import { handleError } from "../utils/errorHandler";

export const fetchAlumnosInscritos = async (): Promise<AlumnosInscritos[]> => {
  try {
    const response = await api.get(`/alumnos-inscritos`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByPrograma = async (): Promise<
  PostulanteProgramaStats[]
> => {
  try {
    const response = await api.get(`/estadistica/postulantes-programa`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosBySemestre = async (): Promise<
  PostulanteSemestreStats[]
> => {
  try {
    const response = await api.get(`/estadistica/postulantes-semestre`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
