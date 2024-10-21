import { useEffect, useState } from "react";
import {
  fetchDelegados,
  deleteDelegado,
} from "@/app/services/delegadoServices";
import { Delegado } from "@/app/types";
import { toast } from "sonner";

export const useDelegados = (
  shouldRefresh: boolean,
  onDelegadoChange: (id?: number) => void
) => {
  const [delegados, setDelegados] = useState<Delegado[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDelegados();
  }, [shouldRefresh]);

  const loadDelegados = async () => {
    try {
      const delegadosData = await fetchDelegados();
      setDelegados(delegadosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los delegados");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este delegado?")) {
      try {
        await deleteDelegado(id);
        setDelegados((prev) =>
          prev.filter((delegado) => delegado.id_delegado !== id)
        );
        toast.success("Delegado eliminado correctamente");
        onDelegadoChange();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return { delegados, loading, handleDelete };
};
