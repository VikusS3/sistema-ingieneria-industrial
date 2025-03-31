export interface Delegado {
  id_delegado: number;
  nombre: string;
  dni: string;
  telefono: string;
  semestre: string;
  email: string;
  estado: string;
}

export interface DelegadoSemestreStats {
  semestre: string;
  cantidad: number;
}

export interface DelegadoListUserProps {
  shouldRefresh: boolean;
  onDelegadoChange: (id?: number) => void;
}

export interface DelegadoFormProps {
  delegadoId?: number;
  onDelegadoChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface DelegadoListProps {
  shouldRefresh: boolean;
  onDelegadoChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface DelegadoTableUserProps {
  delegados: Delegado[];
}

export interface DelegadoTableProps {
  delegados: Delegado[];
  onDelegadoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}
