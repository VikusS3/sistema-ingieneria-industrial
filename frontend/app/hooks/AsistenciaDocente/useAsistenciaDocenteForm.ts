import { useEffect, useState } from "react";
import {
  updateJustificacion,
  fetchRegistroHorarioDetails,
} from "@/app/services/registroHorarioServices";
import { toast } from "sonner";
import { handleError } from "@/app/utils/errorHandler";

export const useAsistenciaDocenteForm = (
  horarioId: number,
  onJustificacionChange?: () => void,
  onSubmitSuccess?: () => void
) => {
  //   const [fecha, setFecha] = useState("");
  //   const [semana, setSemana] = useState("");
  //   const [horaEntrada, setHoraEntrada] = useState("");
  //   const [horaSalida, setHoraSalida] = useState("");
  //   const [docente, setDocente] = useState("");
  //   const [curso, setCurso] = useState("");
  //   const [semestre, setSemestre] = useState("");
  const [justificacion, setJustificacion] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const fetchDetails = async () => {
      try {
        const registroHorario = await fetchRegistroHorarioDetails(horarioId);
        // setFecha(registroHorario.fecha);
        // setSemana(registroHorario.semana);
        // setHoraEntrada(registroHorario.hora_entrada);
        // setHoraSalida(registroHorario.hora_salida);
        // setDocente(registroHorario.docente.nombre);
        // setCurso(registroHorario.curso.id_curso);
        // setSemestre(registroHorario.semestre.id_semestre);
        setJustificacion(registroHorario.justificacion);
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
  }, [horarioId]);

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await updateJustificacion(horarioId, justificacion);
      toast.success("Justificación actualizada");
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error: any) {
      console.error(error);
      toast.error("Error al actualizar la justificación");
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    // fecha,
    // semana,
    // horaEntrada,
    // horaSalida,
    // docente,
    // curso,
    // semestre,
    justificacion,
    setJustificacion,
    loading,
    handleSubmit,
  };
};
