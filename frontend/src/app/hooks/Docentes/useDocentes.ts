import { useCallback, useEffect, useState } from "react";
import {
  deleteDocente,
  fetchDocentesForUsers,
} from "@/src/app/services/docenteService";
import { Docente } from "@/src/app/types/Docente";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useDocentes = (shouldRefresh: boolean) => {
  const [docentes, setDocentes] = useState<Docente[]>([]);

  const [loading, setLoading] = useState(true);

  const MySwal = withReactContent(Swal);

  const loadDocentes = useCallback(async () => {
    try {
      const docenteData = await fetchDocentesForUsers();
      setDocentes(docenteData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocentes();
  }, [shouldRefresh, loadDocentes]);

  const handleDelete = async (id: number) => {
    const result = await MySwal.fire({
      title: "¿Estás seguro de inactivar a este docente?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, inactivar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deleteDocente(id);
        setDocentes((prev) =>
          prev.filter((docente) => docente.id_docente !== id)
        );
        toast.warning("Docente inactivado correctamente");
        loadDocentes();
      } catch (error) {
        console.error(error);
        toast.error("No se pudo inactivar el docente");
      }
    }
  };

  return {
    docentes,
    loading,
    handleDelete,
  };
};

export const useDocentesForUser = (shouldRefresh: boolean) => {
  const [docentesForUsers, setDocentesForUsers] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDocentesForUser = useCallback(async () => {
    try {
      const docentesData = await fetchDocentesForUsers();
      setDocentesForUsers(docentesData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocentesForUser();
  }, [shouldRefresh, loadDocentesForUser]);

  return {
    docentesForUsers,
    loading,
  };
};
