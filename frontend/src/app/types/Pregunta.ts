export interface Pregunta {
  formulario_id: number;
  id: number;
  opciones: Array<null | string>;
  orden: number;
  pregunta: string;
  tipo_pregunta: string;
  pregunta_padre_id?: number | null; // ID de la pregunta padre (opcional)
  condiciones_visibilidad?: string[]; // Condiciones de visibilidad (opcional)
}

export interface PreguntaListProps {
  formularioId: number;

  preguntas: Pregunta[];

  error?: string;

  onPreguntaChange: (id: number) => void;

  handleDeletePregunta: (id: number) => void;
}

export interface PreguntasFormProps {
  formularioId: number;
  preguntaId?: number;
  onPreguntaChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export interface PreguntaListProps {
  shouldRefresh: boolean;
  formularioId: number;
  onPreguntaChange: (id: number) => void;
  isModalOpen: boolean;
}
