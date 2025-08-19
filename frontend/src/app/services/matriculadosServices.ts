import api from "../lib/axiosConfig";
import {
  AlumnosMatriculados,
  EstadisticaSolicitudesRecientes,
  EstadisticaTotalMatriculados,
  EstadisticaTotalPrograma,
  EstadisticaTotalSemestre,
  EstadisticaTotalProgramaYSemestre,
  EstadisticaInscritosMatriculados,
  EstadisticaInscritosMatriculadosSemestre,
  EstadisticaTotalSemestreComparacion,
} from "../types/AlumnosMatriculados";
import { handleError } from "../utils/errorHandler";

export const fetchAlumnosMatriculados = async (): Promise<
  AlumnosMatriculados[]
> => {
  try {
    const response = await api.get(`/alumnos-matriculados`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteAlumnosMatriculadosSemestre = async (
  semestre: string
): Promise<void> => {
  try {
    await api.delete(`/matriculados-semestre-delete/${semestre}`);
  } catch (error) {
    handleError(error);
  }
};

/*
  Funciones para las estadisticas de matriculados
*/

export const totalAlumnosMatriculados =
  async (): Promise<EstadisticaTotalMatriculados> => {
    try {
      const response = await api.get(`/estadistica/matriculados-total`);
      return response.data;
    } catch (error) {
      handleError(error);
      return { total_matriculados: 0 };
    }
  };

export const totalAlumnosMatriculadosSemestre = async (): Promise<
  EstadisticaTotalSemestre[]
> => {
  try {
    const response = await api.get(`/estadistica/matriculados-semestre`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosPrograma = async (): Promise<
  EstadisticaTotalPrograma[]
> => {
  try {
    const response = await api.get(`/estadistica/matriculados-programa`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosPorSemestre = async (
  semestre: string
): Promise<EstadisticaTotalMatriculados> => {
  try {
    const response = await api.get(
      `/estadistica/total-matriculados-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return { total_matriculados: 0 };
  }
};

export const totalAlumnosMatriculadosProgramaPorSemestre = async (
  semestre: string
): Promise<EstadisticaTotalPrograma[]> => {
  try {
    const response = await api.get(
      `/estadistica/matriculados-programa-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const solicitudesRecientesSemestre = async (
  semestre: string
): Promise<EstadisticaSolicitudesRecientes[]> => {
  try {
    const response = await api.get(
      `/estadistica/solicitudes-recientes/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
// Cambia el tipo de retorno a un objeto
export const totalAlumnosMatriculadosComparacion =
  async (): Promise<EstadisticaInscritosMatriculados> => {
    try {
      const response = await api.get(
        `/estadistica/comparacion-inscritos-matriculados`
      );
      return response.data;
    } catch (error) {
      handleError(error);
      return { total_inscritos: 0, total_matriculados: 0 };
    }
  };

export const totalAlumnosMatriculadosSemestreComparacion = async (): Promise<
  EstadisticaTotalSemestreComparacion[]
> => {
  try {
    const response = await api.get("/estadistica/comparacion-semestre");
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const totalAlumnosMatriculadosComparacionPorSemestre = async (
  semestre: string
): Promise<EstadisticaInscritosMatriculadosSemestre> => {
  try {
    const response = await api.get(
      `/estadistica/comparacion-inscritos-matriculados-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return { semestre: "", total_inscritos: 0, total_matriculados: 0 };
  }
};

export const totalComparacionProgramaSemestre = async (
  semestre: string
): Promise<EstadisticaTotalProgramaYSemestre[]> => {
  try {
    const response = await api.get(
      `/estadistica/comparacion-programa-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

// Respuesta real del endpoint /api/alumnos-mat-json
// [{ programa: string, total: number, ciclos: [{ ciclo: number, total: number, cursos: [{ curso: string, total: number, secciones: [{ seccion: string, total: number }] }]}] }]
export const totalAlumnosMatriculadosPorEspecialidad = async (
  semestre?: string
): Promise<
  Array<{
    programa: string;
    total: number;
    ciclos: Array<{
      ciclo: number;
      total: number;
      cursos: Array<{
        curso: string;
        total: number;
        secciones: Array<{ seccion: string; total: number }>;
      }>;
    }>;
  }>
> => {
  try {
    const response = await api.get(`/alumnos-mat-json`, {
      params: {
        cod_semestre: semestre,
      },
    });
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};
