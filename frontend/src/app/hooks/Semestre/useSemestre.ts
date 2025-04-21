import {
  fetchSemestres,
  deleteSemestre,
} from "@/src/app/services/semestreServices";
import { Semestre } from "@/src/app/types/Semestre";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useQuery } from "@tanstack/react-query";

export const useSemestre = (shouldRefresh: boolean) => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Semestre[]>({
    queryKey: ["semestres"],
    queryFn: fetchSemestres,
    enabled: shouldRefresh, // Solo se ejecuta si shouldRefresh es true
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este semestre?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteSemestre(id);
          query.refetch(); // Refetch the data using react-query
          toast.warning("Semestre eliminado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el semestre");
        }
      }
    });
  };

  return {
    semestres: query.data || [], // Devuelve los semestres o un array vacío si no hay datos
    loading: query.isLoading, // Estado de carga
    error: query.error, // Error en caso de que ocurra
    refetchSemestres: query.refetch, // Función para refetch
    isFetching: query.isFetching, // Estado de si se están obteniendo los datos
    isError: query.isError, // Estado de error
    handleDelete, // Función para eliminar un semestre
    deleteLoading: query.isLoading, // Estado de carga al eliminar
  };
};
