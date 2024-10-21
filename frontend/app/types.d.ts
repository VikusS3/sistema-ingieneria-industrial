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
  email: string;
}
