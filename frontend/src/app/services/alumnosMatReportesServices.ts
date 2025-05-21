import api from "../lib/axiosConfig";
import { AlumnosMatDatos, AlumnosMatTypes } from "../types/AlumnosMat";
import { handleError } from "../utils/errorHandler";

export const fetchCiclos = async (): Promise<AlumnosMatTypes[]> => {
  try {
    const response = await api.get<AlumnosMatTypes[]>("/alumnos-mat-ciclos");
    return response.data;
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    handleError(error);
    return [];
  }
};

export const fetchSecciones = async (): Promise<AlumnosMatTypes[]> => {
  try {
    const response = await api.get<AlumnosMatTypes[]>("/alumnos-mat-secciones");
    return response.data;
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    handleError(error);
    return [];
  }
};

export const fetchMaestrias = async (): Promise<AlumnosMatTypes[]> => {
  try {
    const response = await api.get<AlumnosMatTypes[]>("/alumnos-mat-maestrias");
    return response.data;
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    handleError(error);
    return [];
  }
};

export const fetchSemestres = async (): Promise<AlumnosMatTypes[]> => {
  try {
    const response = await api.get<AlumnosMatTypes[]>("/alumnos-mat-semestres");
    return response.data;
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    handleError(error);
    return [];
  }
};

export const fetchAsignaturasMaestriaYCiclo = async (
  codMaestria: string,
  numCiclo: number
): Promise<AlumnosMatTypes[]> => {
  try {
    const response = await api.get<AlumnosMatTypes[]>(
      `/alumnos-mat-asignaturas-filtradas`,
      {
        params: {
          cod_maestria: codMaestria,
          num_ciclo_ano_asig: numCiclo,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    handleError(error);
    return [];
  }
};

export const fetchAlumnosDatos = async (): Promise<AlumnosMatDatos[]> => {
  try {
    const response = await api.get<AlumnosMatDatos[]>(
      "/alumnos-mat-nombre-completo"
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    handleError(error);
    return [];
  }
};
