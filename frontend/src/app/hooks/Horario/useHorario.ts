import {
  deleteHorario,
  fetchHorarioForUser,
} from "@/src/app/services/horarioServices";
import { Horario } from "@/src/app/types/Horario";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useHorarios = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Horario[]>({
    queryKey: ["horarios"],
    queryFn: fetchHorarioForUser,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    const result = await MySwal.fire({
      title: "¿Estás seguro de eliminar este horario?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deleteHorario(id);
        query.refetch();
        toast.warning("Horario eliminado correctamente");
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el horario");
      }
    }
  };

  return {
    horarios: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchHorarios: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};
