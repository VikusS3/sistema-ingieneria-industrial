export interface AlumnosMatriculados {
  id: number;
  codigo_sm: number;
  dni: string;
  alumno: string;
  programa: string;
  semestre: string;
  curso: string;
  course1: string | null;
  course2: string | null;
  course3: string | null;
  course4: string | null;
  fecha_solicitud: string;
}

export interface AlumnosMatriculadosTableProps {
  alumnosMatriculados: AlumnosMatriculados[];
}

export interface EstadisticaTotalMatriculados {
  total_matriculados: number;
}

export interface EstadisticaTotalSemestre {
  semestre: string;
  total: number;
}

export interface EstadisticaTotalPrograma {
  programa: string;
  total: number;
}

export interface EstadisticaSolicitudesRecientes {
  acumulado: number;
  fecha: string;
  total: number;
}
