/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchSemestreDetails,
  createSemestre,
  updateSemestre,
} from "@/src/app/services/semestreServices";
import { toast } from "sonner";
import { useSemestre } from "./useSemestre";

export const useSemestreForm = (
  semestreId?: number,
  onSemestreChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [estado, setEstado] = useState("");
  const [loading, setLoading] = useState(false);

  const { refetchSemestres } = useSemestre();
  const resetForm = () => {
    setNombre("");
    setFechaInicio("");
    setFechaFin("");
    setEstado("");
  };

  useEffect(() => {
    if (!semestreId) {
      resetForm();
      return;
    }

    const fetchData = async () => {
      try {
        const semestre = await fetchSemestreDetails(semestreId);
        setNombre(semestre.nombre);
        setFechaInicio(semestre.fecha_inicio);
        setFechaFin(semestre.fecha_fin);
        setEstado(semestre.estado);
      } catch (error: any) {
        console.error(error);
      }
    };

    fetchData();
  }, [semestreId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (semestreId) {
        await updateSemestre(semestreId, nombre, fechaInicio, fechaFin, estado);
        refetchSemestres();
      } else {
        await createSemestre(nombre, fechaInicio, fechaFin, estado);
        refetchSemestres();
      }
      toast.success(
        `El semestre ${semestreId ? "se ha actualizado" : "se ha creado"}`
      );
      if (onSubmitSuccess) onSubmitSuccess();
      resetForm();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Ha ocurrido un error"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onSemestreChange) onSemestreChange();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  return {
    nombre,
    setNombre,
    fechaInicio,
    loading,
    estado,
    setEstado,
    setFechaInicio,
    fechaFin,
    setFechaFin,
    handleSubmit,
    handleCancel,
  };
};
