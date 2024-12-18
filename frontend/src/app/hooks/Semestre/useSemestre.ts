import { useEffect, useState } from "react";
import {
  fetchSemestres,
  deleteSemestre,
} from "@/src/app/services/semestreServices";
import { Semestre } from "@/src/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useSemestre = (
  shouldRefresh: boolean
  // onSemestreChange: (id?: number) => void
) => {
  const [semestres, setSemestres] = useState<Semestre[]>([]);
  const [loading, setLoading] = useState(true);
  const MySwal = withReactContent(Swal);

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
    MySwal.fire({
      title: "¿Estás seguro de eliminar este semestre?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteSemestre(id);
          setSemestres((prev) =>
            prev.filter((semestre) => semestre.id_semestre !== id)
          );
          toast.warning("Semestre eliminado correctamente");
          loadSemestres();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el semestre");
        }
      }
    });
  };

  return { semestres, loading, handleDelete };
};
