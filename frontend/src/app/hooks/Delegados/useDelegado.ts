import {
  fetchDelegados,
  deleteDelegado,
  fetchDelegadosForUser,
} from "@/src/app/services/delegadoServices";
import { Delegado } from "@/src/app/types/Delegado";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useDelegados = () => {
  const MySwal = withReactContent(Swal);
  const query = useQuery<Delegado[]>({
    queryKey: ["delegados"],
    queryFn: fetchDelegados,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de inactivar este delegado?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, inactivar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteDelegado(id);
          query.refetch();
          toast.warning("Delegado inactivado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo inactivar el delegado");
        }
      }
    });
  };

  return {
    delegados: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchDelegados: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};

export const useDelegadosForUser = (shouldRefresh: boolean) => {
  const query = useQuery<Delegado[]>({
    queryKey: ["delegados-for-user"],
    queryFn: fetchDelegadosForUser,
    enabled: shouldRefresh,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  return {
    delegadosForUser: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchDelegadosForUser: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
  };
};
