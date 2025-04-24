import { fetchSustentacionAll } from "@/src/app/services/sustentacionesServices";
import { Sustentaciones } from "@/src/app/types/Sustentaciones";
import { useQuery } from "@tanstack/react-query";

export const useSustentacionesPublic = () => {
  const query = useQuery<Sustentaciones[]>({
    queryKey: ["sustentaciones"],
    queryFn: fetchSustentacionAll,
    staleTime: 1000 * 60 * 5, // 5 minutes
    refetchOnWindowFocus: false,
  });

  return {
    sustentaciones: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchSustentaciones: query.refetch,
  };
};
