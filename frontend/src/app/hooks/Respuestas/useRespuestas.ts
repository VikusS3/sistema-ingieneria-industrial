/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback } from "react";
import {
  formulariosPreguntas,
  storeRespuestas,
} from "../../services/respuestaServices";
import { toast } from "sonner";
import { FormularioPregunta } from "../../types";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
export const useRespuestas = (formularioId: number) => {
  const [formulario, setFormulario] = useState<FormularioPregunta | null>(null); // Cambiar a un solo objeto
  const [respuestas, setRespuestas] = useState<{ [key: number]: string }>({});
  const [loading, setLoading] = useState(true);
  const [nombre, setNombre] = useState<string>("");
  const [correo, setCorreo] = useState<string>("");
  const router = useRouter();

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

  const validateForm = (
    nombre: string,
    correo: string,
    preguntas: any[], // Tipo de pregunta adecuado
    respuestas: { [key: number]: string }
  ) => {
    if (!nombre || !correo) {
      toast.error("Por favor, completa tu nombre y correo.");
      return false;
    }

    for (const pregunta of preguntas) {
      if (pregunta.tipo_pregunta === "texto" && !respuestas[pregunta.id]) {
        toast.error(`Por favor, responde la pregunta: "${pregunta.pregunta}"`);
        return false;
      }

      if (pregunta.tipo_pregunta !== "texto" && !respuestas[pregunta.id]) {
        toast.error(
          `Por favor, selecciona una opción para la pregunta: "${pregunta.pregunta}"`
        );
        return false;
      }
    }

    return true;
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();

    // Validamos antes de proceder
    const isValid = validateForm(
      nombre,
      correo,
      formulario?.preguntas || [],
      respuestas
    );
    if (!isValid) return;

    Swal.fire({
      title: "¿Estás seguro?",
      text: "¿Deseas enviar tus respuestas?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, enviar",
      cancelButtonText: "Cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        handleSubmit(nombre, correo);
        setNombre("");
        setCorreo("");
        router.push("/paginas/visual/encuestas/formulario/respuesta-enviada");
      }
    });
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
    validateForm,
    handleButtonClick,
    nombre,
    setNombre,
    correo,
    setCorreo,
  };
};
