export interface RegistroHorario {
  id_registro: number;
  id_horario: number;
  unique_id: string;
  fecha: string;
  semana: string;
  hora_entrada: string;
  hora_salida: string;
  justificacion: string;
  docente: string;
  curso: string;
  semestre: string;
  fecha_exacta_inicio: string;
}

export interface Paginacion {
  current_page: number;
  data: Horario[];
  first_page_url: string;
  from: number;
  last_page: number;
  last_page_url: string;
  links: { url: string | null; label: string; active: boolean }[];
  next_page_url: string | null;
  path: string;
  per_page: number;
  prev_page_url: string | null;
  to: number;
  total: number;
}

export interface RegistroJustificacionesStats {
  total_horarios: number;
  horarios_con_justificacion: number;
  horarios_sin_justificacion: number;
}

export interface RegistroHorarioTableProps {
  registroHorarios: RegistroHorario[];
  onRegistroHorarioChange: (id: number, semana: number) => void;
  handleDelete: (id: number) => void;
}

export interface ChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    hoverBackgroundColor: string[];
    borderColor?: string[];
    borderWidth?: number;
    yAxisID?: string;
    type?: T; // Hacer el tipo opcional y basado en el genérico
  }[];
}

export interface ChartData2<T extends keyof ChartTypeRegistry = "bar"> {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string[];
    hoverBackgroundColor?: string[];
    borderColor?: string[];
    borderWidth?: number;
    yAxisID?: string;
    type?: T; // Hacer el tipo opcional y basado en el genérico
  }[];
}

export interface EstadisticasEncuestaResponse {
  total_respuestas: {
    headers: object;
    original: {
      total_respuestas: number;
    };
    exception: null | string;
  };
  respuestas_por_tipo: {
    headers: object;
    original: {
      respuestas_por_tipo: {
        [key: string]: number;
      };
    };
    exception: null | string;
  };
  respuestas_por_opcion: {
    headers: object;
    original: {
      respuestas_por_opcion: {
        [key: string]: {
          [opcion: string]: number;
        };
      };
    };
    exception: null | string;
  };
  respuestas_mas_comunes: {
    headers: object;
    original: {
      respuestas_mas_comunes: {
        [key: string]: Array<{
          respuesta: string;
          total: number;
        }>;
      };
    };
    exception: null | string;
  };
  estadisticas_docentes: ResponseWrapper<{
    estadisticas_docentes: {
      [docente: string]: {
        total_respuestas: number;
        promedio: number;
        distribucion: { [key: string]: number };
      };
    };
  }>;
}

export interface ResponseWrapper<T> {
  headers: object;
  original: T;
  exception: null | string;
}

export interface EstadisticaDesempenoDocente {
  [key: string]: {
    pregunta: string;
    total_respuestas: number;
    maximo: number;
    obtenido: number;
    porcentaje: number;
    calificacion_vigesimal: number;
  }[];
}

export interface DesempenoCursos {
  [curso: string]: EstadisticaDesempenoDocente[];
}

export interface OpcionesInputProps {
  opciones: (string | null)[];
  setOpciones: React.Dispatch<React.SetStateAction<(string | null)[]>>;
}

export interface SearchField {
  label: string;
  value: string; // Cambiado a string
}

export interface SearchBarProps {
  fields: SearchField[];
  onSearch: (field: string, query: string) => void;
}

export interface AsistenciaDocenteFormProps {
  registroId?: number;
  selectedSemana?: number | null;
  onJustificacionChange?: () => void;
  onSubmitSuccess?: () => void;
}

export interface RegistroAsistenciaDocenteListProps {
  shouldRefresh: boolean;
  onAsistenciaDocenteChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface MesaDeAyudaListUserProps {
  shouldRefresh: boolean;
  onMesaDeAyudaChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export interface HistorialMarcacion {
  clase_fin: string;
  clase_inicio: string;
  curso: string;
  dia: string;
  docente: string;
  fecha_clase: string;
  fecha_exacta_inicio: string;
  hora_entrada: string;
  hora_salida: string;
  id_horario: number;
  justificaciones: null;
  semana: number;
  semestre: string;
  registro_id: number;
}

export interface UltimaMarcacion {
  curso: string;
  docente: string;
  fecha_registro: string;
  hora_entrada: string | null;
  hora_salida: string | null;
  justificacion: string | null;
  semana: number;
}
