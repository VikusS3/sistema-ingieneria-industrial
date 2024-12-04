import { useState } from "react";
import { handleMarcacion } from "@/app/services/horarioServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { CursoHorario } from "@/app/types";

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
    const result = await MySwal.fire({
      title: "¿Estás seguro?",
      text: `¿Quieres marcar el curso como ${estado}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, marcar",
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

  return {
    confirmarMarcacion,
    marcarCurso,
    setCursos,
    cursos,
    loading,
  };
};
