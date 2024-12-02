import { useCallback, useEffect, useState } from "react";
import {
  fetchDocentes,
  deleteDocente,
  fetchDocentesForUsers,
} from "@/app/services/docenteService";
import { Docente } from "@/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useDocentes = (shouldRefresh: boolean) => {
  const [docentes, setDocentes] = useState<Docente[]>([]);

  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const MySwal = withReactContent(Swal);

  const loadDocentes = useCallback(async () => {
    try {
      const docenteData = await fetchDocentes(currentPage);
      setDocentes(docenteData.data);
      setTotalPages(docenteData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    loadDocentes();
  }, [shouldRefresh, loadDocentes, currentPage]);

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
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    console.log("page", page);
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
