import { useCallback, useState, useEffect } from "react";
import {
  deleteEvento,
  fetchEventosForUser,
} from "@/src/app/services/eventoServices";
import { Eventos } from "@/src/app/types/Eventos";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useEventos = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Eventos[]>({
    queryKey: ["eventos"],
    queryFn: fetchEventosForUser,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de terminar este evento?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, terminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteEvento(id);
          query.refetch(); // Refrescar los datos después de eliminar
          toast.warning("Evento eliminado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el evento");
        }
      }
    });
  };

  return {
    eventos: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchEventos: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
  };
};

export const useEventosForUser = (shouldRefresh: boolean) => {
  const [eventosForUser, seteventosForUser] = useState<Eventos[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEventosForUser = useCallback(async () => {
    try {
      const eventosData = await fetchEventosForUser();
      seteventosForUser(eventosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEventosForUser();
  }, [shouldRefresh, loadEventosForUser]);

  return {
    eventosForUser,
    loading,
  };
};
