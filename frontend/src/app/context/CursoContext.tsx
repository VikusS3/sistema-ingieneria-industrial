/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { createContext, useContext, useEffect, useState } from "react";
import { CursoHorario } from "@/src/app/types/Curso";
import { handleMarcacion } from "@/src/app/services/horarioServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

type CursoMarcado = {
  estado: string;
  horaInicio?: string;
  horaFin?: string;
  fechaMarcacion: string; // ISO string (ej: "2023-10-25T12:00:00Z")
};

type CursosContextType = {
  cursos: CursoHorario[];
  setCursos: (cursos: CursoHorario[]) => void;
  confirmarMarcacion: (
    id: string,
    estado: string,
    horaInicio: string
  ) => Promise<void>;
  habilitarInicio: (horaInicio: string) => boolean;
  habilitarFin: (horaFin: string) => boolean;
  esDiaCorrecto: (dia: string) => boolean;
  loading: boolean;
  cursosMarcados: Record<string, CursoMarcado>;
  esCursoMarcado: (id: string) => boolean;
};

const CursosContext = createContext<CursosContextType | null>(null);

export const CursosProvider = ({ children }: { children: React.ReactNode }) => {
  const [cursos, setCursos] = useState<CursoHorario[]>([]);

  const [loading, setLoading] = useState(false);
  const [cursosMarcados, setCursosMarcados] = useState<
    Record<string, CursoMarcado>
  >({});
  const MySwal = withReactContent(Swal);

  useEffect(() => {
    const marcadosGuardados = localStorage.getItem("cursosMarcados");
    if (marcadosGuardados) {
      try {
        const parsed: Record<string, CursoMarcado> =
          JSON.parse(marcadosGuardados);
        const hoy = new Date();

        const filtrados = Object.fromEntries(
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          Object.entries(parsed).filter(([_, value]) => {
            if (!value?.fechaMarcacion) return false; // Si no tiene fecha, lo descartamos
            const fechaMarcacion = new Date(value.fechaMarcacion);
            const diferenciaDias =
              (hoy.getTime() - fechaMarcacion.getTime()) /
              (1000 * 60 * 60 * 24);
            return diferenciaDias <= 6; // Conservar solo los <= 6 días
          })
        );

        setCursosMarcados(filtrados);
        localStorage.setItem("cursosMarcados", JSON.stringify(filtrados));
      } catch (error) {
        toast.error("Error al parsear cursosMarcados");
        localStorage.removeItem("cursosMarcados"); // Limpia si hay datos corruptos
      }
    }
  }, []);

  // Actualizamos el estado del curso con su nuevo estado
  const actualizarEstadoCurso = (
    horarioId: string,
    nuevoEstado: string,
    horaInicio?: string,
    horaFin?: string
  ) => {
    setCursos((prev) =>
      prev.map((c) =>
        c.id_horario.toString() === horarioId
          ? {
              ...c,
              estado: nuevoEstado,
              hora_inicio: horaInicio || c.hora_inicio,
              hora_fin: horaFin || c.hora_fin,
            }
          : c
      )
    );

    setCursosMarcados((prev) => {
      const actualizados = {
        ...prev,
        [horarioId]: {
          estado: nuevoEstado,
          horaInicio: horaInicio ?? prev[horarioId]?.horaInicio,
          horaFin: horaFin ?? prev[horarioId]?.horaFin,
          fechaMarcacion: new Date().toISOString(), // Fecha en formato ISO
        } as CursoMarcado, // Aseguramos el tipo
      };

      localStorage.setItem("cursosMarcados", JSON.stringify(actualizados));
      return actualizados;
    });
  };

  const marcarCurso = async (horarioId: string, estado: string) => {
    setLoading(true);
    try {
      await handleMarcacion(horarioId, estado);
      toast.success(`Curso marcado como ${estado}`);
      actualizarEstadoCurso(horarioId, estado);
    } catch (error) {
      toast.error("No se pudo marcar el curso contacte con el administrador");
    } finally {
      setLoading(false);
    }
  };

  const confirmarMarcacion = async (
    horarioId: string,
    estado: string,
    horaInicioStr: string
  ) => {
    const accion = estado === "en_curso" ? "iniciar" : "finalizar";

    const result = await MySwal.fire({
      title: "Sistema de Marcación FII - UPG",
      allowOutsideClick: false,
      showLoaderOnConfirm: true,
      html:
        estado === "en_curso"
          ? `¿Iniciar clase?<br><small>Hora: <strong>${horaInicioStr}</strong></small>`
          : `¿Finalizar clase?<br><small>Hora: <strong>${new Date().toLocaleTimeString()}</strong></small>`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `Sí, ${accion}`,
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      if (estado === "en_curso") {
        await MySwal.fire({
          title: "Clase iniciada",
          text: `A las ${horaInicioStr}`,
          icon: "info",
        });
        actualizarEstadoCurso(horarioId, "en_curso", horaInicioStr);
      } else {
        const horaSalida = new Date().toLocaleTimeString();
        // Actualizar hora de fin solo para el curso específico

        await MySwal.fire({
          title: "Clase finalizada",
          text: `A las ${horaSalida}`,
          icon: "info",
        });
        actualizarEstadoCurso(horarioId, "finalizado", undefined, horaSalida);
      }
      await marcarCurso(horarioId, estado);
    }
  };

  const habilitarInicio = (hora: string) => {
    const inicio = new Date(new Date().toDateString() + " " + hora);
    const ahora = new Date();
    const diferencia = inicio.getTime() - ahora.getTime();
    return diferencia >= -900000 && diferencia <= 900000;
  };

  const habilitarFin = (hora_fin: string) => {
    const ahora = new Date();

    const [hora, minutos] = hora_fin.split(":").map(Number);

    const horaFin = new Date();
    horaFin.setHours(hora, minutos, 0, 0); // fuerza 24h

    const margenDespues = new Date(horaFin);
    margenDespues.setMinutes(horaFin.getMinutes() + 15);

    return ahora >= horaFin && ahora <= margenDespues;
  };

  const esDiaCorrecto = (diaCurso: string): boolean => {
    const dias = [
      "domingo",
      "lunes",
      "martes",
      "miercoles",
      "jueves",
      "viernes",
      "sabado",
    ];
    return dias[new Date().getDay()] === diaCurso.toLowerCase();
  };

  const esCursoMarcado = (id: string): boolean => {
    const cursoMarcado = cursosMarcados[id];
    if (!cursoMarcado?.fechaMarcacion) return false;

    const fechaMarcacion = new Date(cursoMarcado.fechaMarcacion);
    const hoy = new Date();
    const diferenciaDias =
      (hoy.getTime() - fechaMarcacion.getTime()) / (1000 * 60 * 60 * 24);

    return diferenciaDias <= 6; // Válido solo si <= 6 días
  };

  return (
    <CursosContext.Provider
      value={{
        cursos,
        setCursos,
        confirmarMarcacion,
        habilitarInicio,
        habilitarFin,
        esDiaCorrecto,
        loading,
        cursosMarcados,
        esCursoMarcado,
      }}
    >
      {children}
    </CursosContext.Provider>
  );
};

export const useCursosContext = () => {
  const context = useContext(CursosContext);
  if (!context) {
    throw new Error("useCursosContext debe usarse dentro de un CursosProvider");
  }
  return context;
};
