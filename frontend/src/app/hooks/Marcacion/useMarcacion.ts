import { useState } from "react";
import { handleMarcacion } from "@/src/app/services/horarioServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { CursoHorario } from "@/src/app/types/Curso";

export const useMarcacion = (initialCursos: CursoHorario[]) => {
  const [loading, setLoading] = useState(false);
  const [cursos, setCursos] = useState<CursoHorario[]>(initialCursos);
  const MySwal = withReactContent(Swal);

  const marcarCurso = async (horarioId: string, estado: string) => {
    setLoading(true);
    try {
      await handleMarcacion(horarioId, estado);
      toast.success(`Curso marcado como ${estado}`);
      actualizarEstadoCurso(horarioId, estado);
    } catch (error) {
      console.error(error);
      toast.error("No se pudo marcar el curso");
    } finally {
      setLoading(false);
    }
  };

  const confirmarMarcacion = async (horarioId: string, estado: string) => {
    const accion = estado === "en_curso" ? "iniciar" : "finalizar";
    const result = await MySwal.fire({
      title: "¿Estás seguro?",
      text: `¿Quieres ${accion} tú clase?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Sí, ${accion}`,
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      await marcarCurso(horarioId, estado);
    }
  };

  const actualizarEstadoCurso = (horarioId: string, nuevoEstado: string) => {
    setCursos((prevCursos) =>
      prevCursos.map((curso) =>
        curso.id_horario === Number(horarioId)
          ? { ...curso, estado: nuevoEstado }
          : curso
      )
    );
  };

  const habilitarInicio = (horaInicio: string) => {
    const horaInicioCurso = new Date(
      new Date().toDateString() + " " + horaInicio
    );
    const horaActual = new Date();
    const diferencia = horaInicioCurso.getTime() - horaActual.getTime();

    // 15 minutos antes (-900000ms) y 15 minutos después (+900000ms)
    return diferencia >= -900000 && diferencia <= 900000;
  };

  // Verifica si el botón "Marcar como finalizado" debe estar habilitado
  const habilitarFin = (horaFin: string) => {
    const horaFinCurso = new Date(new Date().toDateString() + " " + horaFin);
    const horaActual = new Date();
    const diferencia = horaActual.getTime() - horaFinCurso.getTime();

    // Habilitar a partir de la hora de fin hasta 15 minutos después (+900000ms)
    return diferencia >= 0 && diferencia <= 900000;
  };

  const obtenerDiaActual = (): string => {
    const diaSemana = [
      "Domingo",
      "Lunes",
      "Martes",
      "Miercoles",
      "Jueves",
      "Viernes",
      "Sabado",
    ];
    return diaSemana[new Date().getDay()];
  };

  const esDiaCorrecto = (diaCurso: string): boolean => {
    return (
      diaCurso.toLocaleLowerCase() === obtenerDiaActual().toLocaleLowerCase()
    );
  };

  return {
    confirmarMarcacion,
    marcarCurso,
    setCursos,
    habilitarInicio,
    habilitarFin,
    esDiaCorrecto,
    cursos,
    loading,
  };
};
