import api from "@/src/app/lib/axiosConfig";
import {
  AlumnosInscritos,
  PostulanteProgramaStats,
  PostulanteSemestreStats,
  PostulantesEstadoStats,
  PostulanteSexoStats,
  PostulantesDiscapacidadStats,
  PostulantesDistribucionEdadStats,
  PostulantesPaisStats,
  PostulantesTasaVacantesStats,
  PostulantesEdadPromedioStats,
  PostulantesInscritosPorDiaStats,
  PostulantesUniversidadStats,
  CargosLaboralesResponse,
} from "@/src/app/types/AlumnosInscritos";
import { handleError } from "@/src/app/utils/errorHandler";

/*Funciones para obtener alumnos inscritos*/
export const fetchAlumnosInscritos = async (): Promise<AlumnosInscritos[]> => {
  try {
    const response = await api.get(`/alumnos-inscritos`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const deleteAlumnosSemestre = async (
  semestre: string
): Promise<void> => {
  try {
    await api.delete(`/postulantes-semestre-delete/${semestre}`);
  } catch (error) {
    handleError(error);
  }
};
/*Fin de funciones para obtener alumnos inscritos*/

/*Funciones para estadisticas generales de postulantes*/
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

export const fetchCantidadAlumnosInscritosBySexo = async (): Promise<
  PostulanteSexoStats[]
> => {
  try {
    const response = await api.get(`/estadistica/postulantes-sexo`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByEstado = async (): Promise<
  PostulantesEstadoStats[]
> => {
  try {
    const response = await api.get(`/estadistica/postulantes-estado`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByDiscapacidad = async (): Promise<
  PostulantesDiscapacidadStats[]
> => {
  try {
    const response = await api.get(`/estadistica/postulantes-discapacidad`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByPais = async (): Promise<
  PostulantesPaisStats[]
> => {
  try {
    const response = await api.get(`/estadistica/postulantes-pais`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByPromedioEdad = async (): Promise<
  PostulantesEdadPromedioStats[]
> => {
  try {
    const response = await api.get(`/estadistica/postulantes-edad-promedio`);
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByDistribucionEdad =
  async (): Promise<PostulantesDistribucionEdadStats[]> => {
    try {
      const response = await api.get(
        `/estadistica/postulantes-distribucion-edad`
      );
      return response.data;
    } catch (error) {
      handleError(error);
      return [];
    }
  };
/*Fin de funciones para estadisticas generales de postulantes*/

/*Funciones para estadisticas de alumnos por semestre, incluyendo la tasa de vacantes*/
export const fetchCantidadInscritosSemestre = async (
  semestre: string
): Promise<{ total_inscritos: number }> => {
  try {
    const response = await api.get(
      `estadistica/postulantes-total-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return { total_inscritos: 0 }; // Devuelve un objeto con un valor por defecto
  }
};

export const fetchCantidadAlumnosInscritosByProgramaSemestre = async (
  semestre: string
): Promise<PostulanteProgramaStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-semestre-programa/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosBySexoSemestre = async (
  semestre: string
): Promise<PostulanteSexoStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-sexo-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByEstadoSemestre = async (
  semestre: string
): Promise<PostulantesEstadoStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-estado-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByDiscapacidadSemestre = async (
  semestre: string
): Promise<PostulantesDiscapacidadStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-discapacidad-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByPaisSemestre = async (
  semestre: string
): Promise<PostulantesPaisStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-pais-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByPromedioEdadSemestre = async (
  semestre: string
): Promise<PostulantesEdadPromedioStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-edad-promedio-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByDistribucionEdadSemestre = async (
  semestre: string
): Promise<PostulantesDistribucionEdadStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-distribucion-edad-semestre/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByTasaVacantesSemestre = async (
  semestre: string
): Promise<PostulantesTasaVacantesStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-tasa-cumplimiento/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchCantidadAlumnosInscritosByDiaSemestre = async (
  semestre: string
): Promise<PostulantesInscritosPorDiaStats[]> => {
  try {
    const response = await api.get(
      `estadistica/postulantes-inscripciones/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchAlumnosUniversidadSemestre = async (
  semestre: string
): Promise<PostulantesUniversidadStats[]> => {
  try {
    const response = await api.get(
      `/estadistica/postulantes-inscripciones-universidad/${semestre}`
    );
    return response.data;
  } catch (error) {
    handleError(error);
    return [];
  }
};

export const fetchEstadisticasCargosLaborales = async (
  semestre?: string
): Promise<CargosLaboralesResponse> => {
  try {
    const url = semestre
      ? `/reportes/alumnos-inscritos/cargo-laboral/${semestre}`
      : "/reportes/alumnos-inscritos/cargo-laboral";

    const response = await api.get(url);
    return response.data;
  } catch (error) {
    handleError(error);
    return { total_cargos: 0, cargos_unicos: 0, cargos: [] };
  }
};
/*Fin de funciones para estadisticas de alumnos por semestre, incluyendo la tasa de vacantes*/
