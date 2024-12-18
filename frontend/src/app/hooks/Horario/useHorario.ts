import { useCallback, useEffect, useState } from "react";
import {
  deleteHorario,
  fetchHorarioForUser,
} from "@/src/app/services/horarioServices";
import { Horario } from "@/src/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useHorarios = (
  shouldRefresh: boolean
  // onHorarioChange: (id?: number) => void
) => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [loading, setLoading] = useState(true);
  const MySwal = withReactContent(Swal);

  const loadHorarios = useCallback(async () => {
    try {
      const horariosData = await fetchHorarioForUser();
      setHorarios(horariosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los horarios");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHorarios();
  }, [shouldRefresh, loadHorarios]);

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

  return {
    horarios,
    loading,
    handleDelete,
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
