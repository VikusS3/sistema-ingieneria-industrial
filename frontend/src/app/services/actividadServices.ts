import api from "@/src/app/lib/axiosConfig";
import { Actividad } from "../types/Actividad";
import { handleError } from "../utils/errorHandler";

export const fetchActividades = async (): Promise<Actividad[]> => {
  try {
    const response = await api.get("/actividades");
    return response.data;
  } catch (error) {
    console.log(error);
    handleError(error);
    return [];
  }
};

export const fetchActividad = async (id: number): Promise<Actividad> => {
  try {
    const response = await api.get(`/actividades/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    handleError(error);
    return {} as Actividad;
  }
};

export const createActividad = async (data: FormData): Promise<void> => {
  try {
    await api.post("/actividades", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (error) {
    console.log(error);
    handleError(error);
  }
};

export const createActividadWithoutPdfOrImage = async (
  data: FormData
): Promise<void> => {
  try {
    await api.post("/actividades-without-pdf-or-image", data, {});
  } catch (error) {
    console.log(error);
    handleError(error);
  }
};

export const updateActividad = async (
  id: number,
  data: FormData
): Promise<void> => {
  try {
    await api.put(`/actividades/${id}`, data, {});
  } catch (error) {
    console.log(error);
    handleError(error);
  }
};

export const updateActividadPdf = async (
  id: number,
  data: FormData
): Promise<void> => {
  try {
    await api.put(`/actividades/${id}/pdf`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (error) {
    console.log(error);
    handleError(error);
  }
};

export const updateActividadImagen = async (
  id: number,
  data: FormData
): Promise<void> => {
  try {
    await api.put(`/actividades/${id}/imagen`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  } catch (error) {
    console.log(error);
    handleError(error);
  }
};
export const deleteActividad = async (id: number): Promise<void> => {
  try {
    await api.delete(`/actividades/${id}`);
  } catch (error) {
    console.log(error);
    handleError(error);
  }
};
