import { useEffect, useState } from "react";
import {
  fetchSilabus,
  deleteSilabus,
  fetchSilabusForUsers,
} from "@/app/services/silabusServices";
import { Silabus } from "@/app/types";
import { toast } from "sonner";
import { useCallback } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useSilabus = (
  shouldRefresh: boolean
  // onSilabusChange: (id?: number) => void
) => {
  const [silabus, setSilabus] = useState<Silabus[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const MySwal = withReactContent(Swal);
  const loadSilabus = useCallback(async () => {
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
  }, [currentPage]);

  useEffect(() => {
    loadSilabus();
  }, [shouldRefresh, loadSilabus]);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este silabus?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteSilabus(id);
          setSilabus((prev) =>
            prev.filter((silabus) => silabus.id_silabus !== id)
          );
          toast.warning("Silabus eliminado correctamente");
          loadSilabus();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el silabus");
        }
      }
    });
  };

  const handlePageChange = (page: number) => {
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

export const useSilabusForUser = (
  shouldRefresh: boolean
  // onSilabusChange: (id?: number) => void
) => {
  const [silabusForUser, setsilabusForUser] = useState<Silabus[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSilabus = useCallback(async () => {
    try {
      const silabusData = await fetchSilabusForUsers();
      setsilabusForUser(silabusData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los silabus");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSilabus();
  }, [shouldRefresh, loadSilabus]);

  return {
    silabusForUser,
    loading,
  };
};
