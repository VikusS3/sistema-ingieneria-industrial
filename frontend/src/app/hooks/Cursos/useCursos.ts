import { useCallback, useEffect, useState } from "react";
import {
  deleteCurso,
  fetchCursosForUser,
} from "@/src/app/services/cursosServices";
import { Curso } from "@/src/app/types/Curso";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useCursos = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Curso[]>({
    queryKey: ["cursos"],
    queryFn: fetchCursosForUser,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este curso?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteCurso(id);
          query.refetch(); // Refrescar los datos después de eliminar
          toast.warning("Curso eliminado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el curso");
        }
      }
    });
  };

  return {
    cursos: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchCursos: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};

export const useCursosForUser = (
  shouldRefresh: boolean
  // onCursoChange: (id?: number) => void
) => {
  const [cursosForUser, setcursosForUser] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCursosForUser = useCallback(async () => {
    try {
      const cursosData = await fetchCursosForUser();
      setcursosForUser(cursosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los cursos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCursosForUser();
  }, [shouldRefresh, loadCursosForUser]);

  return {
    cursosForUser,
    loading,
  };
};
