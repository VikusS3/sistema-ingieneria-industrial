import { Curso, Horario } from "../types";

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
