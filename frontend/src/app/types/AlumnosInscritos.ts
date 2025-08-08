export interface AlumnosInscritos {
  id: number;
  nro: number;
  facultad: string | null;
  programa: string;
  semestre: string;
  codigo_postulante: number;
  apellido_paterno: string;
  apellido_materno: string;
  nombres: string;
  nro_documento: string;
  nro_secuencia: string;
  telefono_fijo: string;
  telefono_celular: string;
  correo_electronico: string;
  fecha_nacimiento: string;
  pais: string;
  sexo: string;
  estado_civil: string;
  domicilio: string;
  bachiller: string;
  universidad_bachiller: string;
  año_bachiller: string;
  magister: string | null;
  universidad_magister: string | null;
  año_magister: string;
  centro_laboral: string;
  cargo_actual: string;
  año_cargo: string;
  fecha_hora_inscripcion: string;
  ap_casada: string;
  discapacidad: string;
  tipo_discapacidad: string | null;
}

export interface PostulanteProgramaStats {
  cantidad: number;
  programa: string;
}

export interface PostulanteSemestreStats {
  nombre: string;
  cantidad_registros: number;
}

export interface PostulanteSexoStats {
  cantidad: number;
  sexo: string;
}

export interface PostulantesEstadoStats {
  estado_civil: string;
  cantidad: number;
}

export interface PostulantesInscritosPorDiaStats {
  cantidad: number;
  fecha: string;
  total_acumulado: string;
}
export interface PostulantesDiscapacidadStats {
  cantidad: number;
  discapacidad: string;
}
export interface PostulantesUniversidadStats {
  cantidad: number;
  universidad_bachiller: string;
}
export interface PostulantesCantidadStats {
  total_inscritos: number;
}

export interface PostulantesPaisStats {
  cantidad: number;
  pais: string;
}
export interface PostulantesEdadPromedioStats {
  edad_promedio: string;
}

export interface PostulantesDistribucionEdadStats {
  rango_edad: string;
  total: number;
}

export interface PostulantesTasaVacantesStats {
  porcentaje_cumplimiento: string;
  programa: string;
  total_postulantes: number;
  vacantes: number;
}

export interface CargoLaboralStats {
  cargo: string;
  cantidad: number;
  variantes: Record<string, number>;
}

export interface CargosLaboralesResponse {
  total_cargos: number;
  cargos_unicos: number;
  cargos: CargoLaboralStats[];
}

export interface AlumnosInscritosTableProps {
  alumnosInscritos: AlumnosInscritos[];
}
