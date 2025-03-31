import api from "@/src/app/lib/axiosConfig";
import { Formulario } from "@/src/app/types/Formulario";
import { handleError } from "@/src/app/utils/errorHandler";

export const fetchFormularios = async (): Promise<Formulario[]> => {
  try {
    const response = await api.get("/formularios");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchFormulariosActivos = async (): Promise<Formulario[]> => {
  try {
    const response = await api.get("/formularios-activos");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteFormulario = async (id: number): Promise<void> => {
  try {
    await api.delete(`/formularios/${id}`);
  } catch (error) {
    handleError(error);
  }
};

export const fetchDetailsFormulario = async (
  formularioId: number
): Promise<Formulario> => {
  try {
    const response = await api.get(`/formularios/${formularioId}`);
    return response.data;
  } catch (error) {
    handleError(error);
    return {} as Formulario;
  }
};

export const createFormulario = async (
  nombre: string,
  descripcion: string,
  creado_por: string,
  estado: number
): Promise<void> => {
  try {
    await api.post("/formularios", {
      nombre,
      descripcion,
      creado_por,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};

export const updateFormulario = async (
  id: number,
  nombre: string,
  descripcion: string,
  creado_por: string,
  estado: number
): Promise<void> => {
  try {
    await api.put(`/formularios/${id}`, {
      nombre,
      descripcion,
      creado_por,
      estado,
    });
  } catch (error) {
    handleError(error);
  }
};
