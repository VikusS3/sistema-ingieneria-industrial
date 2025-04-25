import {
  fetchUsuarios,
  deleteUsuario,
} from "@/src/app/services/usuarioServices";
import { useQuery } from "@tanstack/react-query";
import { Usuario } from "@/src/app/types/Usuario";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useUsuarios = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Usuario[]>({
    queryKey: ["usuarios"],
    queryFn: fetchUsuarios,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este usuario?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteUsuario(id);
          query.refetch();
          toast.warning("Usuario eliminado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el usuario");
        }
      }
    });
  };

  return {
    usuarios: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchUsuarios: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};
