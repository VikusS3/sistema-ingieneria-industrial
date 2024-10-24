/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchSemestreDetails,
  createSemestre,
  updateSemestre,
} from "@/app/services/semestreServices";
import { toast } from "sonner";

export const useSemestreForm = (
  semestreId?: number,
  onSemestreChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (semestreId) {
      const fetchDetails = async () => {
        try {
          if (semestreId) {
            const semestre = await fetchSemestreDetails(semestreId);
            setNombre(semestre.nombre);
            setFechaInicio(semestre.fecha_inicio);
            setFechaFin(semestre.fecha_fin);
          } else {
            setNombre("");
            setFechaInicio("");
            setFechaFin("");
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del semestre"
          );
        }
      };
      if (semestreId) fetchDetails();
    } else {
      setNombre("");
      setFechaInicio("");
      setFechaFin("");
    }
  }, [semestreId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (semestreId) {
        await updateSemestre(semestreId, nombre, fechaInicio, fechaFin);
        toast.success("Semestre actualizado correctamente");
      } else {
        await createSemestre(nombre, fechaInicio, fechaFin);
        toast.success("Semestre creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setNombre("");
      setFechaInicio("");
      setFechaFin("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el semestre");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setNombre("");
    setFechaInicio("");
    setFechaFin("");
    if (onSemestreChange) onSemestreChange();
  };

  return {
    nombre,
    setNombre,
    fechaInicio,
    loading,
    setFechaInicio,
    fechaFin,
    setFechaFin,
    handleSubmit,
    handleCancel,
  };
};
