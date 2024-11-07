// frontend/app/hooks/useAulas.ts
import { useEffect, useState } from "react";
import { Programa } from "@/app/types";
import {
  deletePrograma,
  fetchProgramas,
} from "@/app/services/programasServices";
import { toast } from "sonner";

export const useProgramas = (
  shouldRefresh: boolean
  // onAulaChange: (id?: number) => void
) => {
  const [programas, setProgramas] = useState<Programa[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgramas();
  }, [shouldRefresh]);

  const loadProgramas = async () => {
    try {
      const programaData = await fetchProgramas();
      setProgramas(programaData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los programas");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este aula?")) {
      try {
        await deletePrograma(id);
        setProgramas((prev) =>
          prev.filter((programa) => programa.id_programa !== id)
        );
        toast.warning("Programa eliminada correctamente");
        loadProgramas();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return { programas, loading, handleDelete };
};
