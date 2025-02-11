/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchDetailPregunta,
  createPregunta,
  updatePregunta,
} from "@/src/app/services/preguntasServices";
import { toast } from "sonner";
import { handleError } from "@/src/app/utils/errorHandler";

export const usePreguntasForm = (
  formularioId: number,
  preguntaId?: number,
  onPreguntaChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [formId, setFormId] = useState(formularioId);
  const [pregunta, setPregunta] = useState("");
  const [tipo_pregunta, setTipoPregunta] = useState("");
  const [opciones, setOpciones] = useState<(string | null)[]>([]);
  const [orden, setOrden] = useState(0);
  const [preguntaPadreId, setPreguntaPadreId] = useState<number | null>(null);
  const [condicionesVisibilidad, setCondicionesVisibilidad] = useState<
    string[]
  >([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (preguntaId) {
      setLoading(true);
      const fetchData = async () => {
        try {
          const pregunta = await fetchDetailPregunta(preguntaId);
          setPregunta(pregunta.pregunta);
          setTipoPregunta(pregunta.tipo_pregunta);
          setOpciones(pregunta.opciones);
          setOrden(pregunta.orden);
          setPreguntaPadreId(pregunta.pregunta_padre_id || null);
          setCondicionesVisibilidad(pregunta.condiciones_visibilidad || []);
        } catch (error: any) {
          console.error(error);
          toast.error(error.message || "Error al cargar los datos");
          handleError(error);
        } finally {
          setLoading(false);
        }
      };

      if (preguntaId) {
        fetchData();
      }
    }
  }, [preguntaId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (preguntaId) {
        await updatePregunta(
          preguntaId,
          formId,
          pregunta,
          tipo_pregunta,
          opciones,
          orden,
          preguntaPadreId || undefined,
          condicionesVisibilidad
        );
        toast.success("Pregunta actualizada correctamente");
      } else {
        await createPregunta(
          formId,
          pregunta,
          tipo_pregunta,
          opciones,
          orden,
          preguntaPadreId || undefined,
          condicionesVisibilidad
        );
        toast.success("Pregunta creada correctamente");
      }

      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar la pregunta");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    onPreguntaChange?.();
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  return {
    pregunta,
    tipo_pregunta,
    opciones,
    formId,
    orden,
    preguntaPadreId,
    condicionesVisibilidad,
    loading,
    setOrden,
    setPregunta,
    setTipoPregunta,
    setOpciones,
    setPreguntaPadreId,
    setCondicionesVisibilidad,
    handleSubmit,
    handleCancel,
    setFormId,
  };
};
