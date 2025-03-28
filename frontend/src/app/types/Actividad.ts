export interface Actividad {
  created_at: Date;
  descripcion: string;
  estado: string;
  evidencia_enlace: string;
  evidencia_imagen: string;
  evidencia_pdf: string;
  fecha_actividad: string;
  id: number;
  nombre_empleado: string;
  observaciones: string;
  responsable_supervision: string;
  tipo_actividad: string;
  updated_at: Date;
  pdf_url: string;
  imagen_url: string;
}

export interface ActividadTableProps {
  actividades: Actividad[];
  onActividadChange: (id: number) => void;
  handleDelete: (id: number) => void;
  handleDownloadFichaEvidencia: (
    id: number,
    nombre: string,
    fecha: string
  ) => void;
}

export interface ActividadFormProps {
  actividadId?: number;
  onActividadChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface ActividadListProps {
  shouldRefresh: boolean;
  onActividadChange: (id?: number) => void;
  isModalOpen?: boolean;
}
