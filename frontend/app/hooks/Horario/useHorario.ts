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

  useEffect(() => {
    loadHorarios();
  }, [shouldRefresh]);

  const loadHorarios = async () => {
    try {
      const horariosData = await fetchHorarios();
      setHorarios(horariosData);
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

  return { horarios, loading, handleDelete };
};
