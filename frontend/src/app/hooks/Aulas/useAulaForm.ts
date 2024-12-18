/* eslint-disable @typescript-eslint/no-explicit-any */
// frontend/app/hooks/useAulaForm.ts
import { useEffect, useState } from "react";
import {
  fetchAulaDetails,
  createAula,
  updateAula,
} from "@/src/app/services/aulaServices";
import { toast } from "sonner";

export const useAulaForm = (
  aulaId?: number,
  onAulaChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [capacidad, setCapacidad] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (aulaId) {
      setLoading(true);
      const fetchDetails = async () => {
        // toast.promise(
        //   fetchAulaDetails(aulaId)
        //     .then((aula) => {
        //       setNombre(aula.nombre);
        //       setCapacidad(aula.capacidad);
        //     })
        //     .catch((error) => {
        //       console.error(error);
        //       toast.error(
        //         error.message || "Error al cargar los detalles del aula"
        //       );
        //     })
        //     .finally(() => setLoading(false)),
        //   {
        //     loading: "Cargando detalles del aula...",
        //     success: "Detalles del aula cargados correctamente",
        //     error: "Error al cargar los detalles del aula",
        //   }
        // );
        try {
          if (aulaId) {
            const aula = await fetchAulaDetails(aulaId);
            toast.success("Detalles del aula cargados correctamente");
            setNombre(aula.nombre);
            setCapacidad(aula.capacidad);
          } else {
            setNombre("");
            setCapacidad(0);
          }
        } catch (error: any) {
          console.error(error);
          toast.error(error.message || "Error al cargar los detalles del aula");
        } finally {
          setLoading(false);
        }
      };
      //fetchDetails();
      if (aulaId) fetchDetails();
    } else {
      setNombre("");
      setCapacidad(0);
    }
  }, [aulaId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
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
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el aula");
    } finally {
      setLoading(false);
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
    loading,
  };
};
