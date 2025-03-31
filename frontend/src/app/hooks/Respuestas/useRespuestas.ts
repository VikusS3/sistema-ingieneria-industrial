/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect, useCallback } from "react";
import {
  formulariosPreguntas,
  storeRespuestas,
} from "@/src/app/services/respuestaServices";
import { toast } from "sonner";
import { FormularioPregunta } from "@/src/app/types/Formulario";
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
    setRespuestas((prev) => {
      const nuevasRespuestas = { ...prev, [preguntaId]: value };

      // Aquí limpiamos las respuestas de las preguntas dependientes cuando cambiamos la selección de la pregunta padre
      formulario?.preguntas.forEach((pregunta) => {
        if (pregunta.pregunta_padre_id === preguntaId) {
          // Eliminar las respuestas de las preguntas dependientes
          delete nuevasRespuestas[pregunta.id];
        }
      });

      return nuevasRespuestas;
    });
  };

  //Esto valida que responda todas las preguntas
  const validateForm = (
    nombre: string,
    correo: string,
    preguntas: any[], // Tipo de pregunta adecuado
    respuestas: { [key: number]: string },
    verificarCondiciones: (pregunta: any) => boolean // Pasamos la función como parámetro
  ) => {
    if (!nombre || !correo) {
      toast.error("Por favor, completa tu nombre y correo.");
      return false;
    }

    const preguntasVisibles = preguntas.filter(verificarCondiciones); // Filtrar preguntas visibles

    for (const pregunta of preguntasVisibles) {
      if (!respuestas[pregunta.id]) {
        const mensaje =
          pregunta.tipo_pregunta === "texto"
            ? `Por favor, responde la pregunta: "${pregunta.pregunta}"`
            : `Por favor, selecciona una opción para la pregunta: "${pregunta.pregunta}"`;
        toast.error(mensaje);
        return false;
      }
    }

    return true;
  };

  // Verifica si la respuesta anterior es válida para la condición
  const verificarCondiciones = (pregunta: any) => {
    if (
      !pregunta.condiciones_visibilidad ||
      pregunta.condiciones_visibilidad.length === 0
    ) {
      return true; // Si no tiene condiciones, mostrar la pregunta
    }

    // Buscar la respuesta de la pregunta padre
    const preguntaPadre = formulario?.preguntas.find(
      (p) => p.id === pregunta.pregunta_padre_id
    );

    // Si no hay respuesta previa, no mostrar la pregunta
    if (!preguntaPadre) return false;

    const respuestaPadre = respuestas[preguntaPadre.id]; // Asumiendo que `respuestas` contiene las respuestas anteriores

    // Si la respuesta de la pregunta padre está en las condiciones de visibilidad
    return pregunta.condiciones_visibilidad.includes(respuestaPadre);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const isValid = validateForm(
      nombre,
      correo,
      formulario?.preguntas ?? [],
      respuestas,
      verificarCondiciones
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
      toast.success("Respuestas enviadas correctamente");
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
    verificarCondiciones,
  };
};
