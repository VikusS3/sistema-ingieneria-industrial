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

  useEffect(() => {
    loadCursos();
  }, [shouldRefresh]);

  const loadCursos = async () => {
    try {
      const cursosData = await fetchCursos();
      setCursos(cursosData);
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

  return { cursos, loading, handleDelete };
};
