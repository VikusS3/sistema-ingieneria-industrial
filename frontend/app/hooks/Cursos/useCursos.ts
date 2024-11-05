import { useEffect, useState } from "react";
import { fetchCursos, deleteCurso } from "@/app/services/cursosServices";
import { Curso } from "@/app/types";
import { toast } from "sonner";

export const useCursos = (
  shouldRefresh: boolean,
  onCursoChange: (id?: number) => void
) => {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadCursos();
  }, [shouldRefresh, currentPage]);

  const loadCursos = async () => {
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
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este curso?")) {
      try {
        await deleteCurso(id);
        setCursos((prev) => prev.filter((curso) => curso.id_curso !== id));
        toast.success("Curso eliminado correctamente");
        onCursoChange();
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el curso");
      }
    }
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
