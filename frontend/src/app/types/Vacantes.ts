export interface Vacantes {
  id: number;
  programa: string;
  vacantes_disponibles: number;
}

export interface VacantesFormProps {
  vacanteId?: number;
  onVacanteChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface VacantesListProps {
  shouldRefresh: boolean;
  onVacanteChange: (id?: number) => void;
  isModalOpen?: boolean;
}
