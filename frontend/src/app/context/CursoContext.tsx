import React, { createContext, useContext, useState } from "react";
import { CursoHorario } from "@/src/app/types/Curso";
import { handleMarcacion } from "@/src/app/services/horarioServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

type CursosContextType = {
  cursos: CursoHorario[];
  setCursos: (cursos: CursoHorario[]) => void;
  horaInicio: string;
  horaFin: string;
  confirmarMarcacion: (
    id: string,
    estado: string,
    horaInicio: string
  ) => Promise<void>;
  habilitarInicio: (horaInicio: string) => boolean;
  habilitarFin: (horaFin: string) => boolean;
  esDiaCorrecto: (dia: string) => boolean;
  loading: boolean;
  cursosMarcados: { [key: string]: string };
  esCursoMarcado: (id: string) => boolean;
};

const CursosContext = createContext<CursosContextType | null>(null);

export const CursosProvider = ({ children }: { children: React.ReactNode }) => {
  const [cursos, setCursos] = useState<CursoHorario[]>([]);
  const [horaInicio, setHoraInicio] = useState("");
  const [horaFin, setHoraFin] = useState("");
  const [loading, setLoading] = useState(false);
  const [cursosMarcados, setCursosMarcados] = useState<{
    [key: string]: string;
  }>({});
  const MySwal = withReactContent(Swal);

  const actualizarEstadoCurso = (horarioId: string, nuevoEstado: string) => {
    setCursos((prev) =>
      prev.map((c) =>
        c.id_horario === Number(horarioId) ? { ...c, estado: nuevoEstado } : c
      )
    );
    setCursosMarcados((prev) => ({
      ...prev,
      [horarioId]: nuevoEstado,
    }));
  };

  const marcarCurso = async (horarioId: string, estado: string) => {
    setLoading(true);
    try {
      await handleMarcacion(horarioId, estado);
      toast.success(`Curso marcado como ${estado}`);
      actualizarEstadoCurso(horarioId, estado);
    } catch (error) {
      toast.error("No se pudo marcar el curso");
      console.error(error);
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
      title: "Sistema de Marcación",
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
        setHoraInicio(horaInicioStr);
        await MySwal.fire({
          title: "Clase iniciada",
          text: `A las ${horaInicioStr}`,
          icon: "info",
        });
      } else {
        const horaSalida = new Date().toLocaleTimeString();
        setHoraFin(horaSalida);
        await MySwal.fire({
          title: "Clase finalizada",
          text: `A las ${horaSalida}`,
          icon: "info",
        });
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

  const esCursoMarcado = (id: string) => {
    return !!cursosMarcados[id];
  };

  return (
    <CursosContext.Provider
      value={{
        cursos,
        setCursos,
        horaInicio,
        horaFin,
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
