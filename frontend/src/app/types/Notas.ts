export interface Notas {
  id?: number;
  cod_alumno: string;
  id_horario: number;
  nota1: number;
  nota2: number;
  nota3: number;
  promedio: number;
  promedio_letras: string;
}

export interface AlumnosConNotas {
  alumnos: Alumno[];
  ciclo: string;
  curso: string;
  seccion: number;
}

export interface Alumno {
  anio_ingreso: number;
  ape_materno: string;
  ape_paterno: string;
  cod_alumno: number;
  cod_asignatura: string;
  cod_aula: null;
  cod_especialidad: number;
  cod_grupo: null;
  cod_maestria: string;
  cod_plan: string;
  cod_seccion: number;
  cod_semestre: string;
  coe_alumno: null;
  count: null;
  created_at: Date;
  des_asignatura: string;
  id: number;
  mod_fecha: string;
  mod_user: string;
  nom_alumno: string;
  num_ciclo_ano_asig: number;
  num_creditaje: number;
  rep_plan_actual: number;
  rep_x_equiv: string;
  sede_alumno: string;
  updated_at: Date;
}

export interface AlumnoExtendido {
  id_horario: number;
  cod_alumno: number;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  id: number;
  nota1?: number;
  nota2?: number;
  nota3?: number;
  promedio?: number;
  promedio_letras?: string;
}
