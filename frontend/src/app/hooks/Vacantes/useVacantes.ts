import { useEffect, useState } from "react";
import { Vacantes } from "../../types/Vacantes";
import { deleteVacante, fetchVacantes } from "../../services/vacantesServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useVacantes = (shouldRefresh: boolean) => {
  const [vacantes, setVacantes] = useState<Vacantes[]>([]);
  const [loading, setLoading] = useState(true);
  const MySwal = withReactContent(Swal);

  useEffect(() => {
    loadVacantes();
  }, [shouldRefresh]);

  const loadVacantes = async () => {
    try {
      const vacanteData = await fetchVacantes();
      setVacantes(vacanteData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las vacantes");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar esta vacante?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteVacante(id);
          setVacantes((prev) => prev.filter((vacante) => vacante.id !== id));
          toast.warning("Vacante eliminada correctamente");
          loadVacantes();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar la vacante");
        }
      }
    });
  };

  return { vacantes, loading, handleDelete };
};
