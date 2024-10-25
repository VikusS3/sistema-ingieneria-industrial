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

export interface Curso {
  id_curso: number;

  nombre: string;

  ciclo: string;

  seccion: string;

  creditaje: number;

  programa: Programa;

  delegado: Delegado;
}

export interface Horario {
  id_horario: number;
  dia: string;
  hora_inicio: string;
  hora_fin: string;
  aula: Aula;
  curso: Curso;
  docente: Docente;
  semestre: Semestre;
  estado: string;
  modalidad: string;
}

export interface Usuario {
  id_usuario: number;
  nombre: string;
  apellido: string;
  correo: string;
  dni: string;
  rol: string;
  estado: string;
}

interface UserCardProps {
  usuario: {
    id_usuario: number;
    nombre: string;
    apellido: string;
    dni: string;
    correo: string;
    rol: string;
  };
  onUserChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

interface SemestreCardProps {
  semestre: {
    id_semestre: number;
    nombre: string;
    fecha_inicio: string;
    fecha_fin?: string;
  };
  onSemestreChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

interface AulaCardProps {
  aula: {
    id_aula: number;
    nombre: string;
    capacidad: number;
  };
  onAulaChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

interface CursosTableProps {
  cursos: Curso[];
  onCursoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

interface DelegadoTableProps {
  delegados: Delegado[];
  onDelegadoChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

interface DocenteTableProps {
  docentes: Docente[];
  onDocenteChange: (id: number) => void;
  handleDelete: (id: number) => void;
}

interface HorarioTableProps {
  horarios: Horario[];
  onHorarioChange: (id: number) => void;
  handleDelete: (id: number) => void;
}
