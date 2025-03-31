import { useCallback, useEffect, useState } from "react";
import {
  deleteHorario,
  fetchHorarioForUser,
} from "@/src/app/services/horarioServices";
import { Horario } from "@/src/app/types/Horario";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useHorarios = (shouldRefresh: boolean) => {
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
    const result = await MySwal.fire({
      title: "¿Estás seguro de eliminar este horario?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deleteHorario(id);
        setHorarios((prev) =>
          prev.filter((horario) => horario.id_horario !== id)
        );
        toast.warning("Horario eliminado correctamente");
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el horario");
      }
    }
  };

  return {
    horarios,
    loading,
    handleDelete,
  };
};
