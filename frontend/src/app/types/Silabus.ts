import { Docente } from "./SeguimientoDocenteType";
import { Programa } from "./Programa";
import { Curso } from "./Curso";
import { Semestre } from "./Semestre";

export interface Silabus {
  id_silabus: number;
  docente: Docente;
  semestre: Semestre;
  programa: Programa;
  curso: Curso;
  pdf: File | null;
  entregado: boolean;
  pdf_url?: string;
}

export interface SilabusPdf {
  id_docente: number;
  id_semestre: number; // Add this line
  id_programa: number;
  id_curso: number;
  pdf_url?: string;
  entregado: boolean;
}

export interface SilabusFormData {
  id_docente: number;
  id_semestre: number;
  id_programa: number;
  id_curso: number;
  pdf: File | null;
  entregado: boolean;
}

export interface SilabusResponse {
  current_page: number;
  data: Silabus[];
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

export interface SIlabusProgramaStats {
  programa: string;
  cantidad: number;
}

export interface SilabusSemestreStats {
  semestre: string;
  cantidad: number;
}

export interface SilabusListUserProps {
  shouldRefresh: boolean;
  onSilabusChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface SilabusFormProps {
  silabusId?: number;
  onSilabusChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface SilabusListProps {
  shouldRefresh: boolean;
  onSilabusChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface SilabusTableProps {
  silabus: Silabus[];
  onSilabusChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface SilabusTableUserProps {
  silabus: Silabus[];
}
