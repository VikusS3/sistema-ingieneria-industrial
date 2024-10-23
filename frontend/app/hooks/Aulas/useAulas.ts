import { useEffect, useState } from "react";
import { fetchAulas, deleteAula } from "@/app/services/aulaServices";
import { Aula } from "@/app/types";
import { toast } from "sonner";

export const useAulas = (
  shouldRefresh: boolean,
  onAulaChange: (id?: number) => void
) => {
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [loading, setLoading] = useState(true);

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
    if (confirm("¿Estás seguro de eliminar este aula?")) {
      try {
        await deleteAula(id);
        setAulas((prev) => prev.filter((aula) => aula.id_aula !== id)); // Filtrar el aula eliminada
        toast.success("Aula eliminada correctamente");
        onAulaChange(); // Ejecutar la función onAulaChange si se proporciona
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el aula");
      }
    }
  };

  return { aulas, loading, handleDelete };
};
