import { useCallback, useState, useEffect } from "react";
import { fetchEventos, deleteEvento } from "@/app/services/eventoServices";
import { Eventos } from "@/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useEventos = (shouldRefresh: boolean) => {
  const [eventos, setEventos] = useState<Eventos[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const MySwal = withReactContent(Swal);

  const loadEventos = useCallback(async () => {
    try {
      const eventosData = await fetchEventos(currentPage);
      setEventos(eventosData.data);
      setTotalPages(eventosData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los eventos");
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    loadEventos();
  }, [shouldRefresh, loadEventos]);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este evento?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteEvento(id);
          setEventos((prev) =>
            prev.filter((evento) => evento.id_evento !== id)
          );
          toast.warning("Evento eliminado correctamente");
          loadEventos();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el evento");
        }
      }
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    eventos,
    loading,
    currentPage,
    totalPages,
    handleDelete,
    handlePageChange,
  };
};
