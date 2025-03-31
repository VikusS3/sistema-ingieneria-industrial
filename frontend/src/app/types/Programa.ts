export interface Programa {
  id_programa: number;
  codigo: string;
  nombre: string;
  descripcion: string;
}

export interface ProgramaListProps {
  shouldRefresh: boolean;
  onProgramaChange: (id?: number) => void;
  isModalOpen: boolean;
}

export interface ProgramaFormProps {
  programaId?: number;
  onProgramaChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface ProgramaCardProps {
  programa: Programa;
  onProgramaChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface ProgramaCardUserProps {
  programa: Programa;
}
