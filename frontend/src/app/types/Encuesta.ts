export interface Encuesta {
  id: number;
  marca_temporal: string;
  programa: string;
  ciclo: string;
  curso_docente: string;
  motivacion: number;
  claridad: number;
  metodos: number;
  actitud: number;
  objetivos: number;
  material: number;
  expectativas: number;
  novedad: number;
  soporte: number;
  comunicacion: number;
  tramites: number;
  respuesta: number;
  sugerencia: string;
}

export interface EncuestaTableProps {
  encuestas: Encuesta[];
}
