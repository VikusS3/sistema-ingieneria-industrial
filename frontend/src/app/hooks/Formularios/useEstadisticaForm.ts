import {
  fetchEstadisticasGenerales,
  getEstadisticasPorProgramaGeneral,
} from "@/src/app/services/estadisticaEncuestaServices";
import { useQuery } from "@tanstack/react-query";
export const useEstadisticaForm = (formularioid: number) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["estadisticas", formularioid],
    queryFn: () => fetchEstadisticasGenerales(formularioid),
    refetchOnWindowFocus: false,
    enabled: !!formularioid,
  });
  return { data, isLoading, error };
};

export const useEstadisticasPorProgramaGeneral = (formularioId: number) => {
  return useQuery({
    queryKey: ["estadisticas-programa-general", formularioId],
    queryFn: () => getEstadisticasPorProgramaGeneral(formularioId),
    enabled: !!formularioId,
  });
};
