/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery } from "@tanstack/react-query";
import { Facultades } from "../../types/Facultades";
import {
  fetchFacultades,
  deleteFacultades,
} from "../../services/facultadesServices";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { toast } from "sonner";

const MySwal = withReactContent(Swal);

export const useFacultades = () => {
  const query = useQuery<Facultades[]>({
    queryKey: ["facultades"],
    queryFn: fetchFacultades,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar esta facultad?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteFacultades(id);
          query.refetch();
          toast.success("Facultad eliminada correctamente");
        } catch (error: any) {
          toast.error(error.response.data.message);
        }
      }
    });
  };

  return {
    facultades: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchFacultades: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};
