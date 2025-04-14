//import { useCallback, useEffect, useState } from "react";
import { getHistorialMarcacionDocente } from "../../services/horarioServices";
import { HistorialMarcacion } from "../../types";
import { useQuery } from "@tanstack/react-query";

export const useHistorialMarcacion = (id_curso: string, id_docente: string) => {
  const query = useQuery<HistorialMarcacion[]>({
    queryKey: ["historialMarcacion", id_curso, id_docente],
    queryFn: () => getHistorialMarcacionDocente(id_curso, id_docente),
    enabled: !!id_curso && !!id_docente, // Solo se ejecuta si id_curso e id_docente tienen valor
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  const refetchHistorial = async () => {
    await query.refetch(); // Refetch al llamar a esta función
  };

  return {
    historial: query.data || [], // Devuelve el historial o un array vacío si no hay datos
    loading: query.isLoading, // Estado de carga
    error: query.error, // Error en caso de que ocurra
    refetchHistorial, // Función para refetch
    isFetching: query.isFetching, // Estado de si se están obteniendo los datos
    isError: query.isError, // Estado de error
  };
};
