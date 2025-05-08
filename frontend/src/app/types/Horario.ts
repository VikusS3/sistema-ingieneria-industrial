import { Aula } from "./Aula";
import { Curso } from "./Curso";
import { Docente } from "./SeguimientoDocenteType";
import { Semestre } from "./Semestre";

export interface Horario {
  id_horario: number;
  hora_inicio: string;
  hora_fin: string;
  link_meet: string;
  dia: string;
  id_aula: number | null;
  id_curso: number;
  id_docente: number;
  id_semestre: number;
  estado: string;
  modalidad: string;
  created_at: string;
  updated_at: string;
  aula: Aula;
  docente: Docente;
  semestre: Semestre;
  curso: Curso;
}

export interface HorarioCargaDocenteStats {
  docente: string;
  total_horas: number;
}

export interface HorariosResponse {
  data: Paginacion;
  lastUpdated: string;
}

export interface Paginacion {
  current_page: number;
  data: Horario[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: { url: string | null; label: string; active: boolean }[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface HorarioTableProps {
  horarios: Horario[];
  onHorarioChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface HorarioTableUserProps {
  horarios: Horario[];
}

export interface HorarioFormProps {
  horarioId?: number;
  onHorarioChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface HorarioListProps {
  shouldRefresh: boolean;
  onHorarioChange: (id?: number) => void;
  isModalOpen?: boolean;
}
