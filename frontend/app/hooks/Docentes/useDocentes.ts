import { useCallback, useEffect, useState } from "react";
import { fetchDocentes, deleteDocente } from "@/app/services/docenteService";
import { Docente } from "@/app/types";
import { toast } from "sonner";

export const useDocentes = (
  shouldRefresh: boolean
  // onDocenteChange: (id?: number) => void
) => {
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const loadDocentes = useCallback(async () => {
    try {
      const docentesData = await fetchDocentes(currentPage);
      setDocentes(docentesData.data);
      setTotalPages(docentesData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    loadDocentes();
  }, [shouldRefresh, loadDocentes]);

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este docente?")) {
      try {
        await deleteDocente(id);
        setDocentes((prev) =>
          prev.filter((docente) => docente.id_docente !== id)
        );
        toast.warning("Docente inactivado correctamente");
        loadDocentes();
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
    docentes,
    loading,
    handleDelete,
    totalPages,
    currentPage,
    handlePageChange,
  };
};
