export interface Egresados {
  cod_alumno: number;
  ape_paterno: string;
  ape_materno: string;
  nom_alumno: string;
  cod_plan: string;
  cod_especialidad: number;
  ppd_hist: string;
  anio_ingreso: string;
  cod_sem_ult_mat: string;
  cod_maestria: string;
}

export interface EgresadosTableProps {
  egresados: Egresados[];
}

export interface EgresadosSemestre {
  cod_sem_ult_mat: string;
  total: number;
}

export interface EgresadosMaestria {
  cod_maestria: string;
  total: number;
}

export interface EgresadosAnioIngreso {
  anio_ingreso: string;
  total: number;
}
