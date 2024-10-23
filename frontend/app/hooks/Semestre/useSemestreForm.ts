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
  const [fechaInicio, setFechaInicio] = useState<string | null>(null);
  const [fechaFin, setFechaFin] = useState<string | null>(null);

  useEffect(() => {
    if (semestreId) {
      const fetchDetails = async () => {
        try {
          const semestre = await fetchSemestreDetails(semestreId);
          setNombre(semestre.nombre);
          setFechaInicio(semestre.fecha_inicio); // Asume que ya viene en formato correcto
          setFechaFin(semestre.fecha_fin); // Asume que ya viene en formato correcto
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los detalles del semestre");
        }
      };
      fetchDetails();
    } else {
      setNombre("");
      setFechaInicio(null);
      setFechaFin(null);
    }
  }, [semestreId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Verificar que las fechas no sean nulas
      if (fechaInicio && fechaFin) {
        if (semestreId) {
          await updateSemestre(semestreId, nombre, fechaInicio, fechaFin);
          toast.success("Semestre actualizado correctamente");
        } else {
          await createSemestre(nombre, fechaInicio, fechaFin);
          toast.success("Semestre creado correctamente");
        }

        if (onSubmitSuccess) onSubmitSuccess();

        // Limpiar el formulario
        setNombre("");
        setFechaInicio(null);
        setFechaFin(null);
      } else {
        throw new Error("Fecha de inicio y fecha de fin no pueden ser nulas");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el semestre");
    }
  };

  const handleCancel = () => {
    setNombre("");
    setFechaInicio(null);
    setFechaFin(null);
    if (onSemestreChange) onSemestreChange();
  };

  return {
    nombre,
    setNombre,
    fechaInicio,
    setFechaInicio,
    fechaFin,
    setFechaFin,
    handleSubmit,
    handleCancel,
  };
};
