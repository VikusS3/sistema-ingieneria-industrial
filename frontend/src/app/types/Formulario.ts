import { Pregunta } from "./Pregunta";

export interface Formulario {
  id: number;
  nombre: string;
  descripcion: string;
  creado_por: string;
  estado: number;
}

export interface FormularioPregunta {
  creado_por: string;
  nombre: string;
  descripcion: string;
  estado: number;
  id: number;
  preguntas: Pregunta[];
}

export interface FormularioEncuestaProps {
  formulario: {
    nombre: string;
    preguntas: {
      tipo_pregunta: string;
      id: number;
      pregunta: string;
      opciones: string[];
      orden: number;
    }[];
  };
  onSubmit: (nombre: string, correo: string) => void;
  handleChange: (preguntaId: number, value: string) => void;
}

export interface FormularioTableProps {
  formularios: Formulario[];
  onFormularioChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

export interface FormularioListProps {
  formularioId?: number;
  onFormularioChange: (id?: number) => void;
  onSubmitSuccess: () => void;
}
