import { CursoHorario } from "../types/Curso";

export interface Docente {
  id_docente: number;
  nombre: string;
  apellido: string;
  biografia: string;
  dni: string;
  grado_academico: string;
  telefono: string;
  cumpleanios: string;
  email: string;
  contrato: string;
  estado: string;
}

export interface DocenteGradoStats {
  grado_academico: string;
  total: number;
}

export interface DocenteContratoStats {
  contrato: string;
  total: number;
}

export interface DocenteResponse {
  current_page: number;
  data: Docente[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: Array<{
    url: string | null;
    label: string;
    active: boolean;
  }>;
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface DocenteCurso {
  docente: string;
  cursos: CursoHorario[];
}

export interface DocenteListProps {
  shouldRefresh: boolean;
  onDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface DocenteFormProps {
  docenteId?: number;
  onDocenteChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface DocenteListProps {
  shouldRefresh: boolean;
  onDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface DocenteTableProps {
  docentes: Docente[];
  onDocenteChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface DocenteTableUserProps {
  docentes: Docente[];
}
