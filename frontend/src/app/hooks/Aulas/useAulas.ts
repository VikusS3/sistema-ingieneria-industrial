import { fetchAulas, deleteAula } from "@/src/app/services/aulaServices";
import { Aula } from "@/src/app/types/Aula";
import { toast } from "sonner";
import Swal from "sweetalert2";
import { useQuery } from "@tanstack/react-query";
import withReactContent from "sweetalert2-react-content";

export const useAulas = (shouldRefresh: boolean) => {
  const MySwal = withReactContent(Swal);
  const query = useQuery<Aula[]>({
    queryKey: ["aulas"],
    queryFn: fetchAulas,
    enabled: shouldRefresh, // Solo se ejecuta si shouldRefresh es true
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este aula?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteAula(id);
          query.refetch(); // Refetch the data using react-query
          toast.warning("Aula eliminada correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el aula");
        }
      }
    });
  };

  return {
    aulas: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchAulas: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};
