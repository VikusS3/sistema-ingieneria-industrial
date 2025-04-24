import { useEffect, useState } from "react";
import {
  deleteSilabus,
  fetchSilabusForUsers,
} from "@/src/app/services/silabusServices";
import { Silabus } from "@/src/app/types/Silabus";
import { toast } from "sonner";
import { useCallback } from "react";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useQuery } from "@tanstack/react-query";

export const useSilabus = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<Silabus[]>({
    queryKey: ["silabus"],
    queryFn: fetchSilabusForUsers,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este silabus?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteSilabus(id);
          query.refetch();
          toast.warning("Silabus eliminado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el silabus");
        }
      }
    });
  };

  return {
    silabus: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchSilabus: query.refetch,
    handleDeleteSilabus: handleDelete,
  };
};

export const useSilabusForUser = (shouldRefresh: boolean) => {
  const [silabusForUser, setsilabusForUser] = useState<Silabus[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSilabus = useCallback(async () => {
    try {
      const silabusData = await fetchSilabusForUsers();
      setsilabusForUser(silabusData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los silabus");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSilabus();
  }, [shouldRefresh, loadSilabus]);

  return {
    silabusForUser,
    loading,
  };
};
