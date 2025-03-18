import { useEffect, useState } from "react";
import {
  deleteActividad,
  fetchActividades,
} from "@/src/app/services/actividadServices";
import { Actividad } from "@/src/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useCallback } from "react";

export const useActividad = (shouldRefresh: boolean) => {
  const [actividades, setActividades] = useState<Actividad[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const MySwal = withReactContent(Swal);

  const loadActividades = useCallback(async () => {
    try {
      const actividadesData = await fetchActividades();
      setActividades(actividadesData);
    } catch (error) {
      console.error(error);
      setError(true);
      toast.error("No se pudieron cargar las actividades");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadActividades();
  }, [shouldRefresh, loadActividades]);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar esta actividad?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteActividad(id);
          setActividades((prev) =>
            prev.filter((actividad) => actividad.id !== id)
          );
          toast.warning("Actividad eliminada correctamente");
          loadActividades();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar la actividad");
        }
      }
    });
  };

  return {
    actividades,
    loading,
    error,
    handleDelete,
  };
};
