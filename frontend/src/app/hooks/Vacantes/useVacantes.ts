import { Vacantes } from "../../types/Vacantes";
import { deleteVacante, fetchVacantes } from "../../services/vacantesServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import { useQuery } from "@tanstack/react-query";
import withReactContent from "sweetalert2-react-content";

export const useVacantes = () => {
  const query = useQuery<Vacantes[]>({
    queryKey: ["vacantes"],
    queryFn: fetchVacantes,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const MySwal = withReactContent(Swal);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar esta vacante?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteVacante(id);
          query.refetch();
          toast.warning("Vacante eliminada correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar la vacante");
        }
      }
    });
  };

  return {
    vacantes: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refecthVacantes: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};
