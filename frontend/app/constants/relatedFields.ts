import { Curso, Horario, Silabus } from "../types";

export const relatedFieldsCursos = {
  programa: (item: Curso) => item.programa.nombre,
  delegado: (item: Curso) => item.delegado.nombre,
};

export const relatedFieldsHorarios = {
  aula: (item: Horario) => item.aula.nombre,
  curso: (item: Horario) => item.curso.nombre,
  docente: (item: Horario) => item.docente.nombre,
  semestre: (item: Horario) => item.semestre.nombre,
};

export const relatedFieldsSilabus = {
  curso: (item: Silabus) => item.curso.nombre,
  docente: (item: Silabus) => item.docente.nombre,
  programa: (item: Silabus) => item.programa.nombre,
  semestre: (item: Silabus) => item.semestre.nombre,
};
