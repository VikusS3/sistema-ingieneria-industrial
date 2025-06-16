import { Delegado } from "./Delegado";
import { Programa } from "./Programa";

export interface Curso {
  id_curso: number;
  nombre: string;
  ciclo: string;
  seccion: string;
  creditaje: number;
  programa: Programa;
  delegado: Delegado;
}

export interface CursoHorario {
  id_horario: number;
  curso: Curso;
  aula: string;
  semestre: string;
  dia: string;
  hora_inicio: string;
  hora_fin: string;
  modalidad: string;
  estado: string;
}

export interface CursoResponse {
  current_page: number;
  data: Curso[];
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

export interface CursoProgramaStats {
  programa: string;
  total: number;
}

export interface CursoDelegadoStats {
  delegado: string;
  total: number;
}

export interface CursosTableProps {
  cursos: Curso[];
  onCursoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface CursosTableUserProps {
  cursos: Curso[];
}

export type CursoMarcado = {
  estado: string;
  horaInicio?: string;
  horaFin?: string;
  fechaMarcacion: string; // ISO string (ej: "2023-10-25T12:00:00Z")
};
