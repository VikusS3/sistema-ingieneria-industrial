// frontend/app/hooks/useAulaForm.ts
import { useEffect, useState } from "react";
import {
  fetchAulaDetails,
  createAula,
  updateAula,
} from "@/app/services/aulaServices";
import { toast } from "sonner";

export const useAulaForm = (
  aulaId?: number,
  onAulaChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [capacidad, setCapacidad] = useState(0);

  useEffect(() => {
    if (aulaId) {
      const fetchDetails = async () => {
        try {
          const aula = await fetchAulaDetails(aulaId);
          setNombre(aula.nombre);
          setCapacidad(aula.capacidad);
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los detalles del aula");
        }
      };
      fetchDetails();
    } else {
      setNombre("");
      setCapacidad(0);
    }
  }, [aulaId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (aulaId) {
        await updateAula(aulaId, nombre, capacidad);
        toast.success("Aula actualizada correctamente");
      } else {
        await createAula(nombre, capacidad);
        toast.success("Aula creada correctamente");
      }

      if (onSubmitSuccess) onSubmitSuccess();
      setNombre("");
      setCapacidad(0);
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el aula");
    }
  };

  const handleCancel = () => {
    setNombre("");
    setCapacidad(0);
    if (onAulaChange) onAulaChange();
  };

  return {
    nombre,
    setNombre,
    capacidad,
    setCapacidad,
    handleSubmit,
    handleCancel,
  };
};
