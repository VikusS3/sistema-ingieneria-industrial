import { useEffect, useState } from "react";
import {
  fetchSemestres,
  deleteSemestre,
} from "@/app/services/semestreServices";
import { Semestre } from "@/app/types";
import { toast } from "sonner";

export const useSemestre = (
  shouldRefresh: boolean,
  onSemestreChange: (id?: number) => void
) => {
  const [semestres, setSemestres] = useState<Semestre[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSemestres();
  }, [shouldRefresh]);

  const loadSemestres = async () => {
    try {
      const semestresData = await fetchSemestres();
      setSemestres(semestresData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los semestres");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este semestre?")) {
      try {
        await deleteSemestre(id);
        setSemestres((prev) =>
          prev.filter((semestre) => semestre.id_semestre !== id)
        );
        toast.success("Semestre eliminado correctamente");
        onSemestreChange();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return { semestres, loading, handleDelete };
};
