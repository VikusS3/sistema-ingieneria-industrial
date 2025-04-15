"use client";
import { fectchCursosDocente } from "@/src/app/services/docenteService";
import { useQuery } from "@tanstack/react-query";

export const useDocenteCursos = (idDocente: number) => {
  const query = useQuery({
    queryKey: ["docenteCursos", idDocente], // La clave única incluye el ID
    queryFn: () => fectchCursosDocente(idDocente),
    enabled: !!idDocente, // Solo se ejecuta si idDocente tiene valor
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
  });

  const refetchCursos = async () => {
    await query.refetch();
  };

  return {
    docente: query.data?.docente || null,
    cursos: query.data?.cursos || [],
    loading: query.isLoading,
    error: query.error,
    refetchCursos,
    isFetching: query.isFetching,
    isError: query.isError,
  };
};
