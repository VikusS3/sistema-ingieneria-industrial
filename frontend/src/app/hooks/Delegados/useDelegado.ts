import { useCallback, useEffect, useState } from "react";
import {
  fetchDelegados,
  deleteDelegado,
  fetchDelegadosForUser,
} from "@/src/app/services/delegadoServices";
import { Delegado } from "@/src/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useDelegados = (
  shouldRefresh: boolean
  // onDelegadoChange: (id?: number) => void
) => {
  const [delegados, setDelegados] = useState<Delegado[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDelegados = useCallback(async () => {
    try {
      const delegadosData = await fetchDelegados();
      setDelegados(delegadosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los delegados");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDelegados();
  }, [loadDelegados, shouldRefresh]);

  const handleDelete = async (id: number) => {
    const MySwal = withReactContent(Swal);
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
          setDelegados((prev) =>
            prev.map((delegado) =>
              delegado.id_delegado === id
                ? { ...delegado, estado: "inactivo" }
                : delegado
            )
          );
          toast.warning("Delegado inactivado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo inactivar el delegado");
        }
      }
    });
  };

  return {
    delegados,
    loading,
    handleDelete,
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
