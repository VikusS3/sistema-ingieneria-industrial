import { Programa } from "@/src/app/types/Programa";
import {
  deletePrograma,
  fetchProgramas,
} from "@/src/app/services/programasServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useQuery } from "@tanstack/react-query";

export const useProgramas = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Programa[]>({
    queryKey: ["programas"],
    queryFn: fetchProgramas,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este programa?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deletePrograma(id);
          query.refetch();
          toast.warning("Programa eliminado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el programa");
        }
      }
    });
  };

  return {
    programas: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchProgramas: query.refetch,
    handleDeletePrograma: handleDelete,
  };
};
