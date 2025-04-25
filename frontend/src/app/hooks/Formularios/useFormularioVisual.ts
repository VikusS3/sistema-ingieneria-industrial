import { fetchFormulariosActivos } from "@/src/app/services/formularioServices";
import { Formulario } from "@/src/app/types/Formulario";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export const useFormulariosVisual = () => {
  const [notificationMessage, setNotificationMessage] = useState<string>("");

  const query = useQuery<Formulario[]>({
    queryKey: ["registroHorario"],
    queryFn: fetchFormulariosActivos,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  return {
    formularios: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchFormularios: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    notificationMessage,
    setNotificationMessage,
  };
};
