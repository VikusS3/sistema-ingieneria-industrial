import { useState, useEffect, useCallback } from "react";
import {
  fetchSustentaciones,
  deleteSustentacion,
  fetchSustentacionAll,
} from "@/app/services/sustentacionesServices";
import { Sustentaciones } from "@/app/types";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { toast } from "sonner";

export const useSustentaciones = (
  shouldRefresh: boolean
  // onSustentacionChange: (id?: number) => void
) => {
  const [sustentaciones, setSustentaciones] = useState<Sustentaciones[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const MySwal = withReactContent(Swal);

  const loadSustentaciones = useCallback(async () => {
    try {
      const sustentacionesData = await fetchSustentaciones(currentPage);
      setSustentaciones(sustentacionesData.data);
      setTotalPages(sustentacionesData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las sustentaciones");
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    loadSustentaciones();
  }, [shouldRefresh, loadSustentaciones]);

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
          setSustentaciones((prev) =>
            prev.filter((sustentacion) => sustentacion.id_sustentacion !== id)
          );
          toast.warning("Sustentación eliminada correctamente");
          loadSustentaciones();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar la sustentación");
        }
      }
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    sustentaciones,
    loading,
    handleDelete,
    handlePageChange,
    totalPages,
    currentPage,
  };
};

export const useSustentacionesForUser = (
  shouldRefresh: boolean
  // onSustentacionChange: (id?: number) => void
) => {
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
