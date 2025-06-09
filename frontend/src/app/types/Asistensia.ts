export type AlumnosAsistencia = {
  curso: string;
  ciclo: string;
  seccion: string;
  alumnos: Alumno[];
  id_horario: number;
};

export type Alumno = {
  cod_alumno: number;
  nombre_completo: string;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  asistencias: Asistencia[];
};

export type Asistencia = {
  semana: number;
  asistio: boolean | null;
  observacion: null | string;
};
