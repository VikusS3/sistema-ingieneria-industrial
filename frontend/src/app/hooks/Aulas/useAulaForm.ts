/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchAulaDetails,
  createAula,
  updateAula,
} from "@/src/app/services/aulaServices";
import { toast } from "sonner";
import { handleFetchError } from "@/src/app/utils/errorHandler";
import { useAulas } from "./useAulas";

export const useAulaForm = (
  aulaId?: number,
  onAulaChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [capacidad, setCapacidad] = useState(0);
  const [loading, setLoading] = useState(false);

  const { refetchAulas } = useAulas(); // Para refrescar la lista de aulas después de crear/actualizar

  const resetForm = () => {
    setNombre("");
    setCapacidad(0);
  };

  useEffect(() => {
    if (!aulaId) {
      resetForm();
      return;
    }

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const aula = await fetchAulaDetails(aulaId);
        setNombre(aula.nombre);
        setCapacidad(aula.capacidad);
      } catch (error) {
        handleFetchError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [aulaId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (aulaId) {
        await updateAula(aulaId, nombre, capacidad);
        refetchAulas(); // Refrescar la lista de aulas después de actualizar
      } else {
        await createAula(nombre, capacidad);
        refetchAulas(); // Refrescar la lista de aulas después de crear
      }

      toast.success(`Aula ${aulaId ? "actualizada" : "creada"} correctamente`);
      resetForm();
      onSubmitSuccess?.();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Error al guardar el aula"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    onAulaChange?.();
    onSubmitSuccess?.();
  };

  return {
    nombre,
    setNombre,
    capacidad,
    setCapacidad,
    handleSubmit,
    handleCancel,
    loading,
  };
};
