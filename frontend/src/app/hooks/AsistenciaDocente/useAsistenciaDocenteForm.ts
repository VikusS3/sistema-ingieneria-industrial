/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  updateJustificacion,
  fetchRegistroHorarioDetails,
} from "@/src/app/services/registroHorarioServices";
import { toast } from "sonner";
import { handleError } from "@/src/app/utils/errorHandler";
import { useAsistenciaDocente } from "./useAsistenciaDocente";

export const useAsistenciaDocenteForm = (
  registroId?: number,
  selectedSemana?: number | null,
  onJustificacionChange?: () => void,
  onSubmitSuccess?: () => void
) => {
  const [fecha, setFecha] = useState("");
  const [semana, setSemana] = useState<number | null>(null);
  const [horaEntrada, setHoraEntrada] = useState("");
  const [horaSalida, setHoraSalida] = useState("");
  const [docente, setDocente] = useState("");
  const [curso, setCurso] = useState("");
  const [semestre, setSemestre] = useState("");
  const [justificacion, setJustificacion] = useState("");
  const [fechaMarcacion, setFechaMarcacion] = useState("");
  const [loading, setLoading] = useState(false);

  const { refetchRegistroHorarios } = useAsistenciaDocente();

  useEffect(() => {
    if (!registroId) {
      return;
    }
    setLoading(true);
    const fetchDetails = async () => {
      try {
        const registroHorario = await fetchRegistroHorarioDetails(
          registroId,
          selectedSemana ?? 0
        );
        setFecha(registroHorario.fecha);
        setSemana(Number(registroHorario.semana));
        setHoraEntrada(registroHorario.hora_entrada);
        setHoraSalida(registroHorario.hora_salida);
        setDocente(registroHorario.docente);
        setCurso(registroHorario.curso);
        setSemestre(registroHorario.semestre);
        setJustificacion(registroHorario.justificacion || "");
        setFechaMarcacion(registroHorario.fecha_exacta_inicio);
      } catch (error: any) {
        console.error(error);
        toast.error(
          error.message ||
            "Error al cargar los detalles del registro de horario"
        );
        handleError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [registroId, selectedSemana]);

  const handleSubmit = async () => {
    if (!registroId) {
      return;
    }
    try {
      setLoading(true);
      await updateJustificacion(registroId, selectedSemana ?? 0, justificacion);
      refetchRegistroHorarios();
      toast.success("Justificación actualizada");
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error) {
      console.error(error);
      toast.error("Error al actualizar la justificación");
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setJustificacion("");
    if (onJustificacionChange) {
      onJustificacionChange();
    }
  };

  return {
    fecha,
    semana,
    horaEntrada,
    horaSalida,
    docente,
    curso,
    semestre,
    justificacion,
    fechaMarcacion,
    setJustificacion,
    loading,
    handleSubmit,
    handleCancel,
  };
};
