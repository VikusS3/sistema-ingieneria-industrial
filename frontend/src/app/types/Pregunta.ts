export interface Pregunta {
  formulario_id: number;
  id: number;
  opciones: Array<null | string>;
  orden: number;
  pregunta: string;
  tipo_pregunta: string;
  pregunta_padre_id?: number | null;
  condiciones_visibilidad?: string[];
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
