import { useCursosContext } from "../../context/CursoContext";

export const useMarcacion = () => {
  const {
    cursos,
    setCursos,
    confirmarMarcacion,
    habilitarInicio,
    habilitarFin,
    esDiaCorrecto,
    horaInicio,
    horaFin,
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
    horaInicio,
    horaFin,
    loading,
    cursosMarcados,
    esCursoMarcado,
  };
};
