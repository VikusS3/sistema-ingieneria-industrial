/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchProgramaDetails,
  createPrograma,
  updatePrograma,
} from "@/src/app/services/programasServices";
import { toast } from "sonner";
import { useProgramas } from "./useProgramas";

export const useProgramaForm = (
  programaId?: number,
  onProgramaChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [codigo, setCodigo] = useState("");
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [loading, setLoading] = useState(false);

  const { refetchProgramas } = useProgramas();

  useEffect(() => {
    if (programaId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (programaId) {
            const programa = await fetchProgramaDetails(programaId);
            setCodigo(programa.codigo);
            setNombre(programa.nombre);
            setDescripcion(programa.descripcion);
          } else {
            setCodigo("");
            setNombre("");
            setDescripcion("");
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del programa"
          );
        } finally {
          setLoading(false);
        }
      };
      if (programaId) fetchDetails();
    } else {
      setCodigo("");
      setNombre("");
      setDescripcion("");
    }
  }, [programaId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (programaId) {
        await updatePrograma(programaId, codigo, nombre, descripcion);
        toast.success("Programa actualizado correctamente");
        refetchProgramas();
      } else {
        await createPrograma(codigo, nombre, descripcion);
        toast.success("Programa creado correctamente");
        refetchProgramas();
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setCodigo("");
      setNombre("");
      setDescripcion("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el programa");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setCodigo("");
    setNombre("");
    setDescripcion("");
    if (onProgramaChange) onProgramaChange();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  return {
    codigo,
    nombre,
    descripcion,
    loading,
    handleSubmit,
    handleCancel,
    setCodigo,
    setNombre,
    setDescripcion,
  };
};
