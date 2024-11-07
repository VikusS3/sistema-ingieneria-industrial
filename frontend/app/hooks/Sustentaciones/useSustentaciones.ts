import { useState, useEffect, useCallback } from "react";
import {
  fetchSustentaciones,
  deleteSustentacion,
} from "@/app/services/sustentacionesServices";
import { Sustentaciones } from "@/app/types";

import { toast } from "sonner";

export const useSustentaciones = (
  shouldRefresh: boolean
  // onSustentacionChange: (id?: number) => void
) => {
  const [sustentaciones, setSustentaciones] = useState<Sustentaciones[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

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
    if (confirm("¿Estás seguro de eliminar esta sustentación?")) {
      try {
        await deleteSustentacion(id);
        setSustentaciones((prev) =>
          prev.filter((sustentaciones) => sustentaciones.id_sustentacion !== id)
        );
        toast.warning("Sustentación eliminada correctamente");
        loadSustentaciones();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handlePageChange = (page: number) => {
    console.log("page", page);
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
