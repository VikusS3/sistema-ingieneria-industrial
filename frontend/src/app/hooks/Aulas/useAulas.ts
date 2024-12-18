import { useEffect, useState } from "react";
import { fetchAulas, deleteAula } from "@/src/app/services/aulaServices";
import { Aula } from "@/src/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useAulas = (
  shouldRefresh: boolean
  // onAulaChange: (id?: number) => void
) => {
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [loading, setLoading] = useState(true);
  const MySwal = withReactContent(Swal);
  useEffect(() => {
    loadAulas(); // Cargar las aulas cuando el componente se monta o shouldRefresh cambia
  }, [shouldRefresh]); // Se vuelve a ejecutar cuando shouldRefresh cambia

  const loadAulas = async () => {
    try {
      const aulasData = await fetchAulas();
      setAulas(aulasData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las aulas");
    } finally {
      setLoading(false); // Ocultar el loading al finalizar
    }
  };

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este aula?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteAula(id);
          setAulas((prev) => prev.filter((aula) => aula.id_aula !== id)); // Filtrar el aula eliminada
          toast.warning("Aula eliminada correctamente");
          loadAulas(); // Recargar las aulas
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el aula");
        }
      }
    });
  };

  return { aulas, loading, handleDelete };
};
