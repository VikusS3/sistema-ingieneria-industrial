export interface SeguimientoDocente {
  id_seguimiento: number;
  id_docente: number;
  id_curso: number;
  clases: { [key: string]: Clase };
  created_at: Date;
  updated_at: Date;
  docente: Docente;
  curso: Curso;
}

export interface Clase {
  asistencia: boolean;
  material_subido: boolean;
  clase_grabada: boolean;
  observaciones: string;
}

export interface Curso {
  id_curso: number;
  nombre: string;
  ciclo: string;
  seccion: string;
  creditaje: number;
  id_programa: number;
  id_delegado: number;
  created_at: Date;
  updated_at: Date;
  programa: Programa;
}

export interface Programa {
  id_programa: number;
  codigo: string;
  nombre: string;
  descripcion: string;
  created_at: Date;
  updated_at: Date;
}

export interface Docente {
  id_docente: number;
  id_usuario: number;
  nombre: string;
  apellido: string;
  biografia: string;
  dni: string;
  grado_academico: string;
  telefono: string;
  cumpleanios: Date;
  email: string;
  contrato: string;
  estado: number;
  created_at: Date;
  updated_at: Date;
}

export interface SeguimientoDocenteListProps {
  loading: boolean;
  error: Error | null;
  seguimientos: SeguimientoDocente[];
  editClase: (
    id: number,
    numero_clase: number,
    data: Partial<{
      asistencia: boolean;
      material_subido: boolean;
      clase_grabada: boolean;
      observaciones: string | undefined;
    }>
  ) => Promise<void>;
  editarRegistro: (
    id: number,
    data: Partial<SeguimientoDocente>
  ) => Promise<SeguimientoDocente>;
  deleteSeguimientoRegistro: (id: number) => Promise<void>;
  handleDownLoadSeguimientoDocentePdf: (
    id: number,
    nombre: string
  ) => Promise<void>;
}

export interface EditSeguimientoModalProps {
  seguimiento: {
    id_seguimiento: number;
    docente: { nombre: string };
    curso: { nombre: string };
  };
  onClose: () => void;
  onSave: (
    id_seguimiento: number,
    data: Partial<{ docente: Partial<Docente>; curso: Partial<Curso> }>
  ) => void;
}
