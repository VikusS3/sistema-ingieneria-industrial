/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  createVacante,
  updateVacante,
  fetchVacanteDetails,
} from "@/src/app/services/vacantesServices";
import { toast } from "sonner";
import { useVacantes } from "./useVacantes";

export const useVacanteForm = (
  vacanteId?: number,
  onVacanteChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [programa, setPrograma] = useState("");
  const [vacantes_disponibles, setVacantes_disponibles] = useState(0);
  const [loading, setLoading] = useState(false);

  const { refecthVacantes } = useVacantes();

  const resetForm = () => {
    setPrograma("");
    setVacantes_disponibles(0);
  };

  useEffect(() => {
    if (vacanteId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (vacanteId) {
            const vacante = await fetchVacanteDetails(vacanteId);
            setPrograma(vacante.programa);
            setVacantes_disponibles(vacante.vacantes_disponibles);
          } else {
            setPrograma("");
            setVacantes_disponibles(0);
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles de la vacante"
          );
        } finally {
          setLoading(false);
        }
      };
      if (vacanteId) fetchDetails();
    } else {
      setPrograma("");
      setVacantes_disponibles(0);
    }
  }, [vacanteId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (vacanteId) {
        await updateVacante(vacanteId, programa, vacantes_disponibles);
        refecthVacantes();
        toast.success("Vacante actualizada correctamente");
      } else {
        await createVacante(programa, vacantes_disponibles);
        refecthVacantes();
        toast.success("Vacante creada correctamente");
      }
      resetForm();
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al intentar guardar la vacante");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    onVacanteChange?.();
    onSubmitSuccess?.();
  };

  return {
    programa,
    vacantes_disponibles,
    setPrograma,
    setVacantes_disponibles,
    loading,
    handleSubmit,
    handleCancel,
  };
};
