import { useState, useEffect } from "react";
import {
  fetchSustentaciones,
  deleteSustentacion,
} from "@/app/services/sustentacionesServices";
import { Sustentaciones } from "@/app/types";

import { toast } from "sonner";

export const useSustentaciones = (
  shouldRefresh: boolean,
  onSustentacionChange: (id?: number) => void
) => {
  const [sustentaciones, setSustentaciones] = useState<Sustentaciones[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadSustentaciones();
  }, [shouldRefresh, currentPage]);

  const loadSustentaciones = async () => {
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
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar esta sustentación?")) {
      try {
        await deleteSustentacion(id);
        setSustentaciones((prev) =>
          prev.filter((sustentaciones) => sustentaciones.id_sustentacion !== id)
        );
        toast.success("Sustentación eliminada correctamente");
        onSustentacionChange();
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
