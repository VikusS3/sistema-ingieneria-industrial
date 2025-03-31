import { Docente } from "./Docente";

export interface Sustentaciones {
  id_sustentacion: number;
  nombre_sustentador: string;
  grado_sustentar: string;
  mencion: string;
  nombre_tesis: string;
  jurado_presidente: Docente;
  jurado_examinador_1: Docente;
  jurado_examinador_2: Docente;
  asesor: Docente;
  dia: string;
  hora: string;
  lugar: string;
  estado: string;
}

export interface GradoSustentacionesStats {
  grado_sustentar: string;
  total: number;
}

export interface SustentacionesMencionStats {
  mencion: string;
  total: number;
}

export interface SustentacionesAnioStats {
  anio: number;
  total: number;
}

export interface SustentacionesDocentesStats {
  docente_id: string;
  presidente: number;
  examinador_1: number;
  examinador_2: number;
  asesor: number;
}

export interface SustentacionesResponse {
  current_page: number;
  data: Sustentaciones[];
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

export interface SustentacionesTableProps {
  sustentaciones: Sustentaciones[];
  onSustentacionChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface SustentacionesTableUserProps {
  sustentaciones: Sustentaciones[];
}

export interface SustentacionesFormProps {
  sustentacionId?: number;
  onSustentacionChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface SustentacionesListProps {
  shouldRefresh: boolean;
  onSustentacionChange: (id?: number) => void;
  isModalOpen?: boolean;
}
