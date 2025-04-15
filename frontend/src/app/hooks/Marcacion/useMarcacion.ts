import { useCursosContext } from "../../context/CursoContext";

export const useMarcacion = () => {
  const {
    cursos,
    setCursos,
    confirmarMarcacion,
    habilitarInicio,
    habilitarFin,
    esDiaCorrecto,
    loading,
    cursosMarcados,
    esCursoMarcado,
  } = useCursosContext();

  return {
    cursos,
    setCursos,
    confirmarMarcacion,
    habilitarInicio,
    habilitarFin,
    esDiaCorrecto,
    loading,
    cursosMarcados,
    esCursoMarcado,
  };
};
