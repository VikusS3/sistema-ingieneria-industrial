import { useState, useEffect, useCallback } from "react";
import {
  deleteSustentacion,
  fetchSustentacionAll,
} from "@/src/app/services/sustentacionesServices";
import { Sustentaciones } from "@/src/app/types";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { toast } from "sonner";

export const useSustentaciones = (
  shouldRefresh: boolean
  // onSustentacionChange: (id?: number) => void
) => {
  const [sustentaciones, setSustentaciones] = useState<Sustentaciones[]>([]);
  const [loading, setLoading] = useState(true);

  const MySwal = withReactContent(Swal);

  const loadSustentaciones = useCallback(async () => {
    try {
      const sustentacionesData = await fetchSustentacionAll();
      setSustentaciones(sustentacionesData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las sustentaciones");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSustentaciones();
  }, [shouldRefresh, loadSustentaciones]);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar esta sustentación?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteSustentacion(id);
          setSustentaciones((prev) =>
            prev.filter((sustentacion) => sustentacion.id_sustentacion !== id)
          );
          toast.warning("Sustentación eliminada correctamente");
          loadSustentaciones();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar la sustentación");
        }
      }
    });
  };

  return {
    sustentaciones,
    loading,
    handleDelete,
  };
};

export const useSustentacionesForUser = (
  shouldRefresh: boolean
  // onSustentacionChange: (id?: number) => void
) => {
  const [sustentacionesForUser, setsustentacionesForUser] = useState<
    Sustentaciones[]
  >([]);
  const [loading, setLoading] = useState(true);

  const loadSustentacionesForUser = useCallback(async () => {
    try {
      const sustentacionesData = await fetchSustentacionAll();
      setsustentacionesForUser(sustentacionesData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las sustentaciones");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSustentacionesForUser();
  }, [shouldRefresh, loadSustentacionesForUser]);

  return {
    sustentacionesForUser,
    loading,
  };
};
