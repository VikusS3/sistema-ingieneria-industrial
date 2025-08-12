export interface Aula {
  id_aula: number;
  capacidad: number;
  nombre: string;
}

export interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface AulaCardProps {
  aula: Aula;
  onAulaChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface AulaCardUserProps {
  aula: Aula;
}

export interface AulaFormProps {
  aulaId?: number;
  onAulaChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
  isModalOpen: boolean;
}
