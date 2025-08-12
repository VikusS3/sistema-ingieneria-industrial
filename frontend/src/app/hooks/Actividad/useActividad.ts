/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  deleteActividad,
  fetchActividades,
} from "@/src/app/services/actividadServices";
import { Actividad } from "../../types/Actividad";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useQuery } from "@tanstack/react-query";

export const useActividad = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Actividad[]>({
    queryKey: ["actividades"],
    queryFn: fetchActividades,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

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
          query.refetch();
          toast.warning("Actividad eliminada correctamente");
        } catch (error) {
          toast.error("No se pudo eliminar la actividad");
        }
      }
    });
  };

  return {
    actividades: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchActividades: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};
