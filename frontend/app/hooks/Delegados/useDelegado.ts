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
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    loadDelegados();
  }, [shouldRefresh, currentPage]);

  const loadDelegados = async () => {
    try {
      const delegadosData = await fetchDelegados(currentPage);
      setDelegados(delegadosData.data);
      setTotalPages(delegadosData.last_page);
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

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    delegados,
    loading,
    handleDelete,
    handlePageChange,
    totalPages,
    currentPage,
  };
};
