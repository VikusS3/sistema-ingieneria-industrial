import api from "../lib/axiosConfig";
import { Vacantes } from "../types/Vacantes";
import { handleError } from "../utils/errorHandler";

export const fetchVacantes = async (): Promise<Vacantes[]> => {
  try {
    const response = await api.get("/vacantes");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteVacante = async (id: number): Promise<void> => {
  try {
    await api.delete(`/vacantes/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchVacanteDetails = async (
  vacanteId: number
): Promise<Vacantes> => {
  try {
    const response = await api.get(`/vacantes/${vacanteId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Vacantes;
  }
};

export const createVacante = async (
  programa: string,
  vacantes_disponibles: number
): Promise<void> => {
  try {
    await api.post("/vacantes", {
      programa,
      vacantes_disponibles,
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateVacante = async (
  vacanteId: number,
  programa: string,
  vacantes_disponibles: number
): Promise<void> => {
  try {
    await api.put(`/vacantes/${vacanteId}`, {
      programa,
      vacantes_disponibles,
    });
  } catch (error) {
    handleError(error);
  }
};
