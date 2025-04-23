import { useCallback, useEffect, useState } from "react";
import {
  deleteDocente,
  fetchDocentesForUsers,
} from "@/src/app/services/docenteService";
import { Docente } from "@/src/app/types/Docente";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useDocentes = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Docente[]>({
    queryKey: ["docentes"],
    queryFn: fetchDocentesForUsers,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    const result = await MySwal.fire({
      title: "¿Estás seguro de inactivar a este docente?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, inactivar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deleteDocente(id);
        query.refetch(); // Refrescar los datos después de eliminar
        toast.warning("Docente inactivado correctamente");
      } catch (error) {
        console.error(error);
        toast.error("No se pudo inactivar el docente");
      }
    }
  };

  return {
    docentes: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchDocentes: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};

export const useDocentesForUser = (shouldRefresh: boolean) => {
  const [docentesForUsers, setDocentesForUsers] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDocentesForUser = useCallback(async () => {
    try {
      const docentesData = await fetchDocentesForUsers();
      setDocentesForUsers(docentesData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocentesForUser();
  }, [shouldRefresh, loadDocentesForUser]);

  return {
    docentesForUsers,
    loading,
  };
};
