import { useCallback, useEffect, useState } from "react";
import { fetchDocentes, deleteDocente } from "@/app/services/docenteService";
import { Docente } from "@/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useDocentes = (
  shouldRefresh: boolean
  // onDocenteChange: (id?: number) => void
) => {
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const MySwal = withReactContent(Swal);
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
    MySwal.fire({
      title: "¿Estás seguro de inactivar a este docente?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, inactivar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteDocente(id);
          setDocentes((prev) =>
            prev.filter((docente) => docente.id_docente !== id)
          );
          toast.warning("Docente inactivado correctamente");
          loadDocentes();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo inactivar el docente");
        }
      }
    });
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
