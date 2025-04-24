import { useState, useEffect, useCallback } from "react";
import {
  deleteSustentacion,
  fetchSustentacionAll,
} from "@/src/app/services/sustentacionesServices";
import { Sustentaciones } from "@/src/app/types/Sustentaciones";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";

export const useSustentaciones = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Sustentaciones[]>({
    queryKey: ["sustentaciones"],
    queryFn: fetchSustentacionAll,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar esta sustentación?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteSustentacion(id);
          query.refetch();
          toast.warning("Sustentación eliminada correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar la sustentación");
        }
      }
    });
  };

  return {
    sustentaciones: query.data || [],
    loading: query.isLoading,
    error: query.error,
    handleDelete,
    refetchSustentaciones: query.refetch,
  };
};

export const useSustentacionesForUser = (shouldRefresh: boolean) => {
  const [sustentacionesForUser, setsustentacionesForUser] = useState<
    Sustentaciones[]
  >([]);
  const [loading, setLoading] = useState(true);

  const loadSustentacionesForUser = useCallback(async () => {
    try {
      const sustentacionesData = await fetchSustentacionAll();
      setsustentacionesForUser(sustentacionesData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las sustentaciones");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSustentacionesForUser();
  }, [shouldRefresh, loadSustentacionesForUser]);

  return {
    sustentacionesForUser,
    loading,
  };
};
