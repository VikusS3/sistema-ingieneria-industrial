import { useState, useEffect, useCallback } from "react";
import {
  formulariosPreguntas,
  storeRespuestas,
} from "../../services/respuestaServices";
import { toast } from "sonner";
import { FormularioPregunta } from "../../types";
export const useRespuestas = (formularioId: number) => {
  const [formulario, setFormulario] = useState<FormularioPregunta | null>(null); // Cambiar a un solo objeto
  const [respuestas, setRespuestas] = useState<{ [key: number]: string }>({});
  const [loading, setLoading] = useState(true);

  const loadFormularioPreguntas = useCallback(async () => {
    try {
      const formularioData = await formulariosPreguntas(formularioId);

      const formularioSeleccionado = Array.isArray(formularioData)
        ? formularioData.find((form) => form.id === formularioId)
        : formularioData; // Asume que es un único formulario si no es un array

      if (formularioSeleccionado) {
        setFormulario(formularioSeleccionado);
      } else {
        throw new Error("Formulario no encontrado");
      }
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las preguntas");
    } finally {
      setLoading(false);
    }
  }, [formularioId]);

  useEffect(() => {
    loadFormularioPreguntas();
  }, [formularioId, loadFormularioPreguntas]);

  const handleChange = (preguntaId: number, value: string) => {
    setRespuestas((prev) => ({ ...prev, [preguntaId]: value }));
  };

  const handleSubmit = async (
    nombre_encuestado: string,
    correo_encuestado: string
  ) => {
    const payload = {
      formulario_id: formularioId,
      nombre_encuestado,
      correo_encuestado,
      respuestas: Object.keys(respuestas).map((preguntaId) => ({
        pregunta_id: Number(preguntaId),
        respuesta: respuestas[Number(preguntaId)],
      })),
    };

    try {
      await storeRespuestas(payload);
      toast.success("Respuestas guardadas correctamente");
      //limpiar respuestas
      setRespuestas({});
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron guardar las respuestas");
    }
  };

  return {
    formulario,
    respuestas,
    setRespuestas,
    loading,
    handleSubmit,
    handleChange,
  };
};
