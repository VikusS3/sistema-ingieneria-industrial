/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "../lib/axiosConfig";
import {
  AlumnosMat,
  AlumnosMatResponse,
  TotalAlumnosMat,
  TotalAlumnosMatCiclo,
  TotalAlumnosMatPrograma,
  TotalAlumnosMatAnioIngreso,
  TotalAlumnosMatFechaMatriculacion,
  TotalAlumnosMatMaestriaCiclo,
  AlumnosPorPlan,
} from "../types/AlumnosMat";
import { handleError } from "../utils/errorHandler";

export const fetchAlumnosMat = async (): Promise<AlumnosMat[]> => {
  try {
    const response = await api.get<AlumnosMatResponse>("/alumnos-mat");
    // Convertir el objeto en un array de objetos AlumnosMat
    return Object.values(response.data);
  } catch (error) {
    console.error("Error fetching AlumnosMat:", error);
    return [];
  }
};

export const deleteAlumnosMat = async (cod_maestria: string) => {
  try {
    const response = await api.delete(`/alumnos-mat-delete/${cod_maestria}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting AlumnosMat:", error);
    throw error;
  }
};

export const totalAlumnosMatriculados = async (
  codSemestre?: string
): Promise<TotalAlumnosMat> => {
  try {
    const response = await api.get(`/estadistica/matriculados-total`, {
      params: {
        cod_semestre: codSemestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return { total: 0 }; // Retorna un objeto con total en 0 en caso de error
  }
};

export const totalAlumnosMatriculadosPrograma = async (
  codSemestre?: string
): Promise<TotalAlumnosMatPrograma[]> => {
  try {
    const response = await api.get(`/estadistica/matriculados-programa`, {
      params: {
        cod_semestre: codSemestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosCilco = async (
  codSemestre?: string
): Promise<TotalAlumnosMatCiclo[]> => {
  try {
    const response = await api.get(`/estadistica/matriculados-ciclo`, {
      params: {
        cod_semestre: codSemestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosAnioIngreso = async (
  codSemestre?: string
): Promise<TotalAlumnosMatAnioIngreso[]> => {
  try {
    const response = await api.get(`/estadistica/matriculados-anio-ingreso`, {
      params: {
        cod_semestre: codSemestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosFechaMatriculacion = async (
  codSemestre?: string
): Promise<TotalAlumnosMatFechaMatriculacion[]> => {
  try {
    const response = await api.get(
      `/estadistica/matriculados-fecha-matriculacion`,
      {
        params: {
          cod_semestre: codSemestre,
        },
      }
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const TotalAlumnosMatMaestriaPorCiclo = async (
  codSemestre?: string
): Promise<TotalAlumnosMatMaestriaCiclo[]> => {
  try {
    const response = await api.get(`/estadistica/matriculados-maestria-ciclo`, {
      params: {
        cod_semestre: codSemestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosCreditos = async (
  codSemestre?: string
): Promise<any> => {
  try {
    const response = await api.get(`alumnos-mat-distribucion-creditos`, {
      params: {
        cod_semestre: codSemestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosPorPlan = async (
  codSemestre?: string
): Promise<AlumnosPorPlan[]> => {
  try {
    const response = await api.get(`alumnos-mat-cantidad-alumnos-por-plan`, {
      params: {
        cod_semestre: codSemestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
