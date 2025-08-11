import { useEffect, useState } from "react";
import {
  createFacultades,
  updateFacultades,
  fetchDetailsFacultades,
} from "../../services/facultadesServices";
import { toast } from "sonner";
import { useFacultades } from "./useFacultades";

import { handleFetchError } from "../../utils/errorHandler";

export const useFacultadesForm = (
  facultadesId?: number,
  onFacultadesChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [unidad_posgrado, setUnidadPosgrado] = useState("");
  const [vacantes_posgrado, setVacantes_posgrado] = useState(0);
  const [postulantes_posgrado, setPostulantes_posgrado] = useState(0);
  const [loading, setLoading] = useState(false);
  const { refetchFacultades } = useFacultades();

  const resetForm = () => {
    setUnidadPosgrado("");
    setVacantes_posgrado(0);
    setPostulantes_posgrado(0);
  };

  useEffect(() => {
    if (!facultadesId) {
      resetForm();
      return;
    }

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const facultades = await fetchDetailsFacultades(facultadesId);
        setUnidadPosgrado(facultades.unidad_posgrado);
        setVacantes_posgrado(facultades.vacantes_posgrado);
        setPostulantes_posgrado(facultades.postulantes_posgrado);
      } catch (error) {
        handleFetchError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [facultadesId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (facultadesId) {
        await updateFacultades(
          facultadesId,
          unidad_posgrado,
          vacantes_posgrado,
          postulantes_posgrado
        );
        refetchFacultades(); // Refrescar la lista de facultades después de actualizar
      } else {
        await createFacultades(
          unidad_posgrado,
          vacantes_posgrado,
          postulantes_posgrado
        );
        refetchFacultades(); // Refrescar la lista de facultades después de crear
      }

      toast.success(
        `Facultad ${facultadesId ? "actualizada" : "creada"} correctamente`
      );
      resetForm();
      onSubmitSuccess?.();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Error al guardar la facultad"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    onFacultadesChange?.();
    onSubmitSuccess?.();
  };

  return {
    unidad_posgrado,
    setUnidadPosgrado,
    vacantes_posgrado,
    setVacantes_posgrado,
    postulantes_posgrado,
    setPostulantes_posgrado,
    handleSubmit,
    handleCancel,
    loading,
  };
};
