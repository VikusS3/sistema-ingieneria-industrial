import { useCallback, useEffect, useState } from "react";
import { getHistorialMarcacionDocente } from "../../services/horarioServices";
import { HistorialMarcacion } from "../../types";

export const useHistorialMarcacion = (id_curso: string, id_docente: string) => {
  const [historial, setHistorial] = useState<HistorialMarcacion[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Definir la función fetchHistorialMarcacion con useCallback
  const fetchHistorialMarcacion = useCallback(async () => {
    if (!id_curso || !id_docente) return; // Verificar si id_curso e id_docente son válidos
    setLoading(true);
    try {
      const data = await getHistorialMarcacionDocente(id_curso, id_docente);
      setHistorial(data);
    } catch (error) {
      console.error("Error fetching historial de marcacion:", error);
    } finally {
      setLoading(false);
    }
  }, [id_curso, id_docente]);

  useEffect(() => {
    fetchHistorialMarcacion();
  }, [id_curso, fetchHistorialMarcacion, id_docente]);

  return { historial, loading, fetchHistorialMarcacion };
};
