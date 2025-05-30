// src/types/AlumnosMat.ts

export interface AlumnosMat {
  cod_alumno: number;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  anio_ingreso: number;
  cod_semestre: string;
  cod_asignatura: string;
  cod_maestria: string;
  cod_plan: string;
  cod_especialidad: number;
  cod_seccion: number;
  num_ciclo_ano_asig: number;
  cod_grupo: string | null;
  cod_aula: string | null;
  num_creditaje: number;
  mod_user: string;
  mod_fecha: string;
  rep_plan_actual: number;
  sede_alumno: string;
  rep_x_equiv: string;
  coe_alumno: string;
  correo_alumno: string;
  des_asignaturas: string; // Asignaturas concatenadas
}

// Cambiar este tipo para reflejar que recibes un objeto con claves cod_alumno
export interface AlumnosMatResponse {
  [cod_alumno: number]: AlumnosMat;
}

export interface AlumnosMatriculadosMatTableProps {
  alumnosMatriculados: AlumnosMat[];
}

export interface TotalAlumnosMat {
  total: number;
}

export interface TotalAlumnosMatPrograma {
  cod_maestria: string;
  total: number;
}

export interface TotalAlumnosMatCiclo {
  num_ciclo_ano_asig: number;
  total: number;
}

export interface TotalAlumnosMatAnioIngreso {
  anio_ingreso: number;
  total: number;
}

export interface TotalAlumnosMatFechaMatriculacion {
  acumulado: number;
  fecha: string;
  total: number;
}

export interface TotalAlumnosMatMaestriaCiclo {
  cod_maestria: string;
  num_ciclo_ano_asig: number;
  total: number;
}

export interface AlumnosMatTypes {
  label: string;
  value: string | number;
}

export interface AlumnosMatDatos {
  label: string;
  value: number;
}

export interface TotalAlumnosMatCreditos {
  MDE: number;
  MII: number;
  MPRLA: number;
  MSCM: number;
}
