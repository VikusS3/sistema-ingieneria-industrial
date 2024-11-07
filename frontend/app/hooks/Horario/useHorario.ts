import { useCallback, useEffect, useState } from "react";
import { fetchHorarios, deleteHorario } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { toast } from "sonner";

export const useHorarios = (
  shouldRefresh: boolean
  // onHorarioChange: (id?: number) => void
) => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchField, setSearchField] = useState<string | undefined>();
  const [query, setQuery] = useState<string | undefined>();

  const loadHorarios = useCallback(async () => {
    try {
      const horariosData = await fetchHorarios(currentPage, searchField, query);
      setHorarios(horariosData.data);
      setTotalPages(horariosData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los horarios");
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchField, query]);

  useEffect(() => {
    loadHorarios();
  }, [shouldRefresh, currentPage, searchField, query, loadHorarios]);

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este horario?")) {
      try {
        await deleteHorario(id);
        setHorarios((prev) =>
          prev.filter((horario) => horario.id_horario !== id)
        );
        toast.warning("Horario eliminado correctamente");
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handlePageChange = (page: number) => {
    console.log("page", page);
    setCurrentPage(page);
  };

  return {
    horarios,
    loading,
    handleDelete,
    handlePageChange,
    setQuery,
    setCurrentPage,
    setSearchField,
    totalPages,
    currentPage,
  };
};
