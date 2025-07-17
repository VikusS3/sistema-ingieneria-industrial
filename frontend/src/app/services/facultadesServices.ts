import api from "@/src/app/lib/axiosConfig";
import { handleError } from "@/src/app/utils/errorHandler";
import { Facultades, TasaCumplimiento } from "../types/Facultades";

export const fetchFacultades = async (): Promise<Facultades[]> => {
  try {
    const response = await api.get("/facultades");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteFacultades = async (id: number): Promise<void> => {
  try {
    await api.delete(`/facultades/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchDetailsFacultades = async (
  id: number
): Promise<Facultades> => {
  try {
    const response = await api.get(`/facultades/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Facultades;
  }
};

export const updateFacultades = async (
  id: number,
  unidad_posgrado: string,
  vacantes_posgrado: number,
  postulantes_posgrado: number
): Promise<void> => {
  try {
    await api.put(`/facultades/${id}`, {
      unidad_posgrado,
      vacantes_posgrado,
      postulantes_posgrado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const createFacultades = async (
  unidad_posgrado: string,
  vacantes_posgrado: number,
  postulantes_posgrado: number
): Promise<void> => {
  try {
    await api.post("/facultades", {
      unidad_posgrado,
      vacantes_posgrado,
      postulantes_posgrado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const fetchTasaCumplimientoVacantes = async (): Promise<
  TasaCumplimiento[]
> => {
  try {
    const response = await api.get("/estadistica/facultades");
    console.log(response.data);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
