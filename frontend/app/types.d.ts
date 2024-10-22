export interface Aula {
  id_aula: number;
  capacidad: number;
  nombre: string;
}

export interface Programa {
  id_programa: number;
  codigo: string;
  nombre: string;
  descripcion: string;
}

export interface Delegado {
  id_delegado: number;
  nombre: string;
  dni: string;
  telefono: string;
  semestre: string;
  email: string;
}

export interface Semestre {
  id_semestre: number;
  nombre: string;
  fecha_inicio: string;
  fecha_fin: string;
}

export interface Docente {
  id_docente: number;
  nombre: string;
  apellido: string;
  biografia: string;
  dni: string;
  grado_academico: string;
  telefono: string;
  cumpleanios: string;
  email: string;
  estado: string;
}

interface Curso {
  id_curso: number;

  nombre: string;

  ciclo: string;

  seccion: string;

  creditaje: number;

  programa: Programa;

  delegado: Delegado;
}
