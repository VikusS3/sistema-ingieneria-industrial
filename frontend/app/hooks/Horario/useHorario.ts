import { useEffect, useState } from "react";
import { fetchHorarios, deleteHorario } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { toast } from "sonner";

export const useHorarios = (
  shouldRefresh: boolean,
  onHorarioChange: (id?: number) => void
) => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchField, setSearchField] = useState<string | undefined>();
  const [query, setQuery] = useState<string | undefined>();

  useEffect(() => {
    loadHorarios();
  }, [shouldRefresh, currentPage, searchField, query]);

  const loadHorarios = async () => {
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
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este horario?")) {
      try {
        await deleteHorario(id);
        setHorarios((prev) =>
          prev.filter((horario) => horario.id_horario !== id)
        );
        toast.success("Horario eliminado correctamente");
        onHorarioChange();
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
