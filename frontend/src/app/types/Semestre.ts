export interface Semestre {
  id_semestre: number;
  nombre: string;
  fecha_inicio: string;
  fecha_fin: string;
  estado: string;
}

export interface SemestreListProps {
  shouldRefresh: boolean;
  onSemestreChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface SemestreListProps {
  shouldRefresh: boolean;
  onSemestreChange: (id?: number) => void;
}

export interface SemestreFormProps {
  semestreId?: number;
  onSemestreChange?: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface SemestreCardProps {
  semestre: Semestre;
  onSemestreChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface SemestreCardUserProps {
  semestre: Semestre;
}
