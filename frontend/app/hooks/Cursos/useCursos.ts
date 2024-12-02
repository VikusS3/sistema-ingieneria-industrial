import { useCallback, useEffect, useState } from "react";
import {
  fetchCursos,
  deleteCurso,
  fetchCursosForUser,
} from "@/app/services/cursosServices";
import { Curso } from "@/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useCursos = (
  shouldRefresh: boolean
  // onCursoChange: (id?: number) => void
) => {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const MySwal = withReactContent(Swal);
  const loadCursos = useCallback(async () => {
    try {
      const cursosData = await fetchCursos(currentPage);
      setCursos(cursosData.data);
      setTotalPages(cursosData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los cursos");
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    loadCursos();
  }, [shouldRefresh, loadCursos]);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este curso?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteCurso(id);
          setCursos((prev) => prev.filter((curso) => curso.id_curso !== id));
          toast.warning("Curso eliminado correctamente");
          loadCursos();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el curso");
        }
      }
    });
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    cursos,
    loading,
    handleDelete,
    handlePageChange,
    totalPages,
    currentPage,
  };
};

export const useCursosForUser = (
  shouldRefresh: boolean
  // onCursoChange: (id?: number) => void
) => {
  const [cursosForUser, setcursosForUser] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);

  const loadCursosForUser = useCallback(async () => {
    try {
      const cursosData = await fetchCursosForUser();
      setcursosForUser(cursosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los cursos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCursosForUser();
  }, [shouldRefresh, loadCursosForUser]);

  return {
    cursosForUser,
    loading,
  };
};
