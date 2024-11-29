import { useCallback, useEffect, useState } from "react";
import {
  fetchDelegados,
  deleteDelegado,
  fetchDelegadosForUser,
} from "@/app/services/delegadoServices";
import { Delegado } from "@/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useDelegados = (
  shouldRefresh: boolean
  // onDelegadoChange: (id?: number) => void
) => {
  const [delegados, setDelegados] = useState<Delegado[]>([]);

  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const MySwal = withReactContent(Swal);

  const loadDelegados = useCallback(async () => {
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
  }, [currentPage]);

  useEffect(() => {
    loadDelegados();
  }, [shouldRefresh, currentPage, loadDelegados]);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de inactivar este delegado?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, inactivar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteDelegado(id);
          loadDelegados();
          setDelegados((prev) =>
            prev.map((delegado) =>
              delegado.id_delegado === id
                ? { ...delegado, estado: "inactivo" } // Cambiar el estado localmente
                : delegado
            )
          );

          toast.warning("Delegado inactivado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el delegado");
        }
      }
    });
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

export const useDelegadosForUser = (shouldRefresh: boolean) => {
  const [delegadosForUser, setDelegadosForUser] = useState<Delegado[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDelegadosForUser = useCallback(async () => {
    try {
      const delegadosData = await fetchDelegadosForUser();
      setDelegadosForUser(delegadosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los delegados");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDelegadosForUser();
  }, [shouldRefresh, loadDelegadosForUser]);

  return {
    delegadosForUser,
    loading,
  };
};
