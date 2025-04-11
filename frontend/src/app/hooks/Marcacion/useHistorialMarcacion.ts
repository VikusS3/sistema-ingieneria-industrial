//import { useCallback, useEffect, useState } from "react";
import { getHistorialMarcacionDocente } from "../../services/horarioServices";
//import { HistorialMarcacion } from "../../types";
import { useQuery } from "@tanstack/react-query";

export const useHistorialMarcacion = (id_curso: string, id_docente: string) => {
  // const [historial, setHistorial] = useState<HistorialMarcacion[]>([]);
  // const [loading, setLoading] = useState<boolean>(false);

  // // Definir la función fetchHistorialMarcacion con useCallback
  // const fetchHistorialMarcacion = useCallback(async () => {
  //   if (!id_curso || !id_docente) return; // Verificar si id_curso e id_docente son válidos
  //   setLoading(true);
  //   try {
  //     const data = await getHistorialMarcacionDocente(id_curso, id_docente);
  //     setHistorial(data);
  //   } catch (error) {
  //     console.error("Error fetching historial de marcacion:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // }, [id_curso, id_docente]);

  // useEffect(() => {
  //   fetchHistorialMarcacion();
  // }, [id_curso, fetchHistorialMarcacion, id_docente]);

  // return { historial, loading, fetchHistorialMarcacion };
  const query = useQuery({
    queryKey: ["historialMarcacion", id_curso, id_docente],
    queryFn: () => getHistorialMarcacionDocente(id_curso, id_docente),
    enabled: !!id_curso && !!id_docente, // Solo se ejecuta si id_curso e id_docente tienen valor
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
  });

  return {
    historial: query.data || [], // Devuelve el historial o un array vacío si no hay datos
    loading: query.isLoading, // Estado de carga
    error: query.error, // Error en caso de que ocurra
    refetch: query.refetch, // Función para volver a obtener los datos
    isFetching: query.isFetching, // Estado de si se están obteniendo los datos
    isError: query.isError, // Estado de error
  };
};
