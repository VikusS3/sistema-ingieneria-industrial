import { Curso } from "../types";

export const relatedFieldsCursos = {
  programa: (item: Curso) => item.programa.nombre,
  delegado: (item: Curso) => item.delegado.nombre,
};
