import { useState } from "react";
import {
  handleMarcacion,
  //getUltimaMarcacionDocente,
} from "@/src/app/services/horarioServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { CursoHorario } from "@/src/app/types/Curso";
//import { UltimaMarcacion } from "../../types";

export const useMarcacion = (initialCursos: CursoHorario[]) => {
  const [loading, setLoading] = useState(false);
  const [cursos, setCursos] = useState<CursoHorario[]>(initialCursos);
  //const [ultimaMarcacion, setUltimaMarcacion] = useState<UltimaMarcacion[]>();
  const MySwal = withReactContent(Swal);

  // const getUltimaMarcacion = async (id_curso: string) => {
  //   try {
  //     const response = await getUltimaMarcacionDocente(id_curso);
  //     setUltimaMarcacion(response);
  //   } catch (error) {
  //     console.error("Error fetching ultima marcacion:", error);
  //   }
  // };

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

  const confirmarMarcacion = async (
    horarioId: string,
    estado: string,
    horaInicio: string
  ) => {
    const accion = estado === "en_curso" ? "iniciar" : "finalizar";
    const result = await MySwal.fire({
      title: "Sistema de Marcacion Docente UPG FII",
      html:
        estado === "en_curso"
          ? `
        ¿Quieres <strong>${accion}</strong> tu clase? <br> <small>Hora de inicio: <strong>${horaInicio}</strong></small>`
          : `¿Quieres <strong>${accion}</strong> tu clase? <br> <small>Hora actual: <strong>${new Date().toLocaleTimeString()}</strong></small>`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Sí, ${accion}`,
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      if (estado === "en_curso") {
        await MySwal.fire({
          title: "Clase iniciada",
          text: `Estás iniciando tu clase a las ${horaInicio}`,
          icon: "info",
        });
      }
      if (estado === "finalizado") {
        await MySwal.fire({
          title: "Clase finalizada",
          text: `Estás finalizando tu clase a las ${new Date().toLocaleTimeString()}`,
          icon: "info",
        });
      }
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

  // useEffect(() => {
  //   const idCurso = cursos[0]?.curso.id_curso; // Obtener el primer curso para la marcación
  //   if (idCurso) {
  //     getUltimaMarcacion(idCurso.toString());
  //   }
  // }, [cursos]);

  return {
    confirmarMarcacion,
    marcarCurso,
    setCursos,
    habilitarInicio,
    habilitarFin,
    esDiaCorrecto,
    //ultimaMarcacion,
    cursos,
    loading,
  };
};
