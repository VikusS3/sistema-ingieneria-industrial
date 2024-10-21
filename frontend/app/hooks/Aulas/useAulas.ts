// frontend/app/hooks/useAulas.ts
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
    loadAulas();
  }, [shouldRefresh]);

  const loadAulas = async () => {
    try {
      const aulasData = await fetchAulas();
      setAulas(aulasData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las aulas");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este aula?")) {
      try {
        await deleteAula(id);
        setAulas((prev) => prev.filter((aula) => aula.id_aula !== id));
        toast.success("Aula eliminada correctamente");
        onAulaChange();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return { aulas, loading, handleDelete };
};
