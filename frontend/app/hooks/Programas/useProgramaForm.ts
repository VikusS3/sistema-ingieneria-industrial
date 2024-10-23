import { useEffect, useState } from "react";
import {
  fetchProgramaDetails,
  createPrograma,
  updatePrograma,
} from "@/app/services/programasServices";
import { toast } from "sonner";

export const useProgramaForm = (
  programaId?: number,
  onProgramaChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    if (programaId) {
      const fetchDetails = async () => {
        try {
          const programa = await fetchProgramaDetails(programaId);
          setCodigo(programa.codigo);
          setNombre(programa.nombre);
          setDescripcion(programa.descripcion);
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los detalles del programa");
        }
      };
      fetchDetails();
    } else {
      setCodigo("");
      setNombre("");
      setDescripcion("");
    }
  }, [programaId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (programaId) {
        await updatePrograma(programaId, codigo, nombre, descripcion);
        toast.success("Programa actualizado correctamente");
      } else {
        await createPrograma(codigo, nombre, descripcion);
        toast.success("Programa creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setCodigo("");
      setNombre("");
      setDescripcion("");
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el programa");
    }
  };

  const handleCancel = () => {
    setCodigo("");
    setNombre("");
    setDescripcion("");
    if (onProgramaChange) onProgramaChange();
  };

  return {
    codigo,
    nombre,
    descripcion,
    handleSubmit,
    handleCancel,
    setCodigo,
    setNombre,
    setDescripcion,
  };
};
