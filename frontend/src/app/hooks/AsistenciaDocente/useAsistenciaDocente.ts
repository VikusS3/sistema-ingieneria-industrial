import { useCallback, useEffect, useState } from "react";
import { RegistroHorario } from "@/src/app/types";
import { fetchRegistroHorario } from "@/src/app/services/registroHorarioServices";
import { toast } from "sonner";

export const useAsistenciaDocente = (shouldRefresh: boolean) => {
  const [registroHorario, setRegistroHorario] = useState<RegistroHorario[]>([]);

  const [loading, setLoading] = useState(true);

  const loadRegistroHorario = useCallback(async () => {
    try {
      const registroHorarioData = await fetchRegistroHorario();
      setRegistroHorario(registroHorarioData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los registros de horario");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRegistroHorario();
  }, [shouldRefresh, loadRegistroHorario]);

  return {
    registroHorario,
    loading,
  };
};
