export interface Aula {
  id_aula: number;
  capacidad: number;
  nombre: string;
}

export interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
  isModalOpen: boolean; // Nuevo prop para saber si el modal está abierto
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
  aulaId?: number; // Para distinguir entre crear y editar
  onAulaChange: (id?: number) => void; // Prop para notificar al padre que se cambió el aula
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el aula
}

export interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
  isModalOpen: boolean;
}
