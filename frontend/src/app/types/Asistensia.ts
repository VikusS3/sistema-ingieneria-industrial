// src/app/types/Asistensia.ts
export type AlumnosAsistenciaResponse = {
  curso: string;
  ciclo: string;
  seccion: string;
  alumnos: AlumnoAPI[];
  id_horario: number;
};

export type AlumnoAPI = {
  cod_alumno: number;
  nombre_completo: string;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  asistencias: AsistenciaItemAPI[];
};

export interface AsistenciaItemAPI {
  cod_alumno: string;
  semana: number;
  asistio: boolean | null;
  observacion: string | null;
}

export type AlumnoConAsistenciasUI = {
  cod_alumno: number;
  nombre_completo: string;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  asistencias: AsistenciaItemUI[];
};

export interface AsistenciaItemUI {
  cod_alumno: string;
  semana: number;
  asistio: boolean | null;
  observacion: string | null;
}

export interface AsistenciasPayload {
  id_horario: number;
  semana: number;
  asistencias: AsistenciaPayloadItem[];
}

export interface AsistenciaPayloadItem {
  cod_alumno: string;
  asistio: boolean | null;
  observacion: string | null;
}
