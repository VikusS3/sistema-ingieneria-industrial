export interface MesaDeAyuda {
  id_mesa_de_ayuda: number;
  nombres_apellidos: string;
  correo: string;
  numero_celular: string;
  codigo: string;
  tipo_usuario: string;
  tema: string;
  descripcion: string;
  prioridad: string;
  fecha_hora_registro: string;
  fecha_hora_atencion: string;
  atendido_por: string;
  informacion_de_tecnico: string;
  calificacion: string;
  estado: string;
}

export interface MesaDeAyudaEstadoStats {
  estado: string;
  total: number;
}

export interface MesaDeAyudaMesStats {
  mes: string;
  total: number;
}

export interface MesaDeAyudaTecnicoStats {
  atendido_por: string;
  total: number;
}

export interface MesaDeAyudaPrioridadStats {
  prioridad: string;
  total: number;
}

export interface MesaAyudaFormProps {
  mesaDeAyudaId?: number; // Para distinguir entre crear y editar
  onMesaDeAyudaChange?: (id?: number) => void; // Prop para notificar al padre que se cambió el docente
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el docente
  editableFields?: string[]; // Lista de campos editables
  className?: string;
}

export interface MesaAyudaListProps {
  shouldRefresh: boolean;
  onMesaAyudaChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface MesaDeAyudaTableProps {
  mesaDeAyuda: MesaDeAyuda[];
  onMesaDeAyudaChange: (id: number) => void;
  handleDelete: (id: number) => void;
  //! se cambio el tipo de parametro de la funcion handleDownloadFichaTecnica
  handleDownloadFichaTecnica: (nombres_apellidos: string) => void;
}

export interface MesaDeAyudaTableUserProps {
  mesaDeAyuda: MesaDeAyuda[];
}
