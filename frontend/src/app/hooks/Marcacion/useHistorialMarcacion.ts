import { useCallback, useEffect, useState } from "react";
import { getHistorialMarcacionDocente } from "../../services/horarioServices";
import { HistorialMarcacion } from "../../types";

export const useHistorialMarcacion = (id_curso: string) => {
  const [historial, setHistorial] = useState<HistorialMarcacion[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Definir la función fetchHistorialMarcacion con useCallback
  const fetchHistorialMarcacion = useCallback(async () => {
    if (!id_curso) return; // Evitar el fetch si no hay id_curso
    setLoading(true);
    try {
      const data = await getHistorialMarcacionDocente(id_curso);
      setHistorial(data);
    } catch (error) {
      console.error("Error fetching historial de marcacion:", error);
    } finally {
      setLoading(false);
    }
  }, [id_curso]);

  useEffect(() => {
    fetchHistorialMarcacion();
  }, [id_curso, fetchHistorialMarcacion]);

  return { historial, loading, fetchHistorialMarcacion };
};
