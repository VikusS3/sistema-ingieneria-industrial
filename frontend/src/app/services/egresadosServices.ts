import api from "../lib/axiosConfig";
import {
  Egresados,
  EgresadosAnioIngreso,
  EgresadosMaestria,
  EgresadosSemestre,
} from "../types/Egresados";
import { handleError } from "../utils/errorHandler";

export const fetchEgresados = async (): Promise<Egresados[]> => {
  try {
    const response = await api.get<Egresados[]>("/alumnos-egresados");
    return response.data;
  } catch (error) {
    console.error("Error fetching Egresados:", error);
    handleError(error);
    return [];
  }
};

export const deleteEgresados = async (
  cod_maestria: string,
  cod_sem_ult_mat: string
) => {
  try {
    const response = await api.delete(
      `/alumnos-egresados/${cod_maestria}/${cod_sem_ult_mat}`
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting Egresados:", error);
    handleError(error);
    return [];
  }
};

export const getTotalEgresadosPorSemestre = async (): Promise<
  EgresadosSemestre[]
> => {
  try {
    const response = await api.get("estadisticas/alumnos-egresados-semestre");
    return response.data;
  } catch (error) {
    console.error("Error fetching Egresados:", error);
    handleError(error);
    return [];
  }
};

export const getTotalEgresadosPorMaestria = async (): Promise<
  EgresadosMaestria[]
> => {
  try {
    const response = await api.get("estadisticas/alumnos-egresados-maestria");
    return response.data;
  } catch (error) {
    console.error("Error fetching Egresados:", error);
    handleError(error);
    return [];
  }
};

export const getTotalEgresadosPorAnioIngreso = async (): Promise<
  EgresadosAnioIngreso[]
> => {
  try {
    const response = await api.get(
      "estadisticas/alumnos-egresados-anio-ingreso"
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching Egresados:", error);
    handleError(error);
    return [];
  }
};
