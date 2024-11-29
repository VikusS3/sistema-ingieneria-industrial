import { useCallback, useEffect, useState } from "react";
import {
  fetchHorarios,
  deleteHorario,
  fetchHorarioForUser,
} from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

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
  const MySwal = withReactContent(Swal);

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
    MySwal.fire({
      title: "¿Estás seguro de eliminar este horario?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteHorario(id);
          setHorarios((prev) =>
            prev.filter((horario) => horario.id_horario !== id)
          );
          toast.warning("Horario eliminado correctamente");
          loadHorarios();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el horario");
        }
      }
    });
  };

  const handlePageChange = (page: number) => {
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

export const useHorariosForUser = (shouldRefresh: boolean) => {
  const [horariosForUser, setHorariosForUser] = useState<Horario[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHorariosForUser = useCallback(async () => {
    try {
      const horariosData = await fetchHorarioForUser();
      setHorariosForUser(horariosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los horarios");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHorariosForUser();
  }, [shouldRefresh, loadHorariosForUser]);

  return {
    horariosForUser,
    loading,
  };
};
