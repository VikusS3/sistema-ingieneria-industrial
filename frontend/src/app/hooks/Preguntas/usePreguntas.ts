/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState, useCallback } from "react";
import {
  fetchPreguntasByFormulario,
  deletePregunta,
} from "@/src/app/services/preguntasServices";
import { Pregunta } from "@/src/app/types/Pregunta";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const usePreguntas = (shouldRefresh: boolean, formularioId: number) => {
  const [preguntas, setPreguntas] = useState<Pregunta[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const MySwal = withReactContent(Swal);

  const loadPreguntas = useCallback(async () => {
    try {
      const preguntasData = await fetchPreguntasByFormulario(formularioId);
      setPreguntas(preguntasData);
    } catch (error) {
      setError(error as string);
      toast.error("No se pudieron cargar las preguntas");
    } finally {
      setLoading(false);
    }
  }, [formularioId]);

  useEffect(() => {
    loadPreguntas();
  }, [shouldRefresh, loadPreguntas, formularioId]);

  // Función para eliminar una pregunta
  const handleDeletePregunta = (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro?",
      text: "No podrás revertir esto",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        deletePregunta(id)
          .then(() => {
            setPreguntas((prev) =>
              prev.filter((pregunta) => pregunta.id !== id)
            );
            toast.success("Pregunta eliminada correctamente");
            loadPreguntas();
          })
          .catch(() => {
            setError("Error al eliminar la pregunta.");
            toast.error("Error al eliminar la pregunta.");
          });
      }
    });
  };

  return {
    preguntas,
    loading,
    error,
    handleDeletePregunta,
  };
};
