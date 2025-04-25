import { RegistroHorario } from "@/src/app/types";
import { fetchRegistroHorario } from "@/src/app/services/registroHorarioServices";
import { useQuery } from "@tanstack/react-query";

export const useAsistenciaDocente = () => {
  const query = useQuery<RegistroHorario[]>({
    queryKey: ["registroHorario"],
    queryFn: fetchRegistroHorario,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  return {
    registroHorario: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchRegistroHorarios: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
  };
};
