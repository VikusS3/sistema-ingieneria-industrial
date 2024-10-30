import { useEffect, useState } from "react";
import { fetchSilabus, deleteSilabus } from "@/app/services/silabusServices";
import { Silabus } from "@/app/types";
import { toast } from "sonner";

export const useSilabus = (
  shouldRefresh: boolean,
  onSilabusChange: (id?: number) => void
) => {
  const [silabus, setSilabus] = useState<Silabus[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadSilabus();
  }, [shouldRefresh, currentPage]);

  const loadSilabus = async () => {
    try {
      const silabusData = await fetchSilabus(currentPage);
      setSilabus(silabusData.data);
      setTotalPages(silabusData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los silabus");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este silabus?")) {
      try {
        await deleteSilabus(id);
        setSilabus((prev) =>
          prev.filter((silabus) => silabus.id_silabus !== id)
        );
        toast.success("Silabus eliminado correctamente");
        onSilabusChange();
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
    silabus,
    loading,
    handleDelete,
    handlePageChange,
    totalPages,
    currentPage,
  };
};
