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
