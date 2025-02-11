import { useState, useEffect } from "react";
import {
  EstadisticasEncuestaResponse,
  EstadisticaDesempenoDocente,
} from "@/src/app/types";
import {
  obtenerEstadisticasEncuesta,
  obtenerEstadisticaDesempenoDocente,
} from "@/src/app/services/estadisticaEncuestaServices";

export const useEstadisticaForm = (formularioid: number | null) => {
  const [estadisticas, setEstadisticas] =
    useState<EstadisticasEncuestaResponse | null>(null);
  const [estadisticaDesempenoDocente, setEstadisticaDesempenoDocente] =
    useState<EstadisticaDesempenoDocente | null>(null);
  const [loadingEstadisticas, setLoadingEstadisticas] = useState<boolean>(true);
  const [loadingDesempeno, setLoadingDesempeno] = useState<boolean>(true);

  useEffect(() => {
    if (formularioid !== null) {
      // Llamada para obtener las estadísticas de la encuesta
      setLoadingEstadisticas(true);
      obtenerEstadisticasEncuesta(formularioid)
        .then((data) => {
          setEstadisticas(data);
        })
        .catch((error) => {
          console.error("Error obteniendo estadísticas de encuesta:", error);
        })
        .finally(() => setLoadingEstadisticas(false));

      // Llamada para obtener las estadísticas de desempeño docente
      setLoadingDesempeno(true);
      obtenerEstadisticaDesempenoDocente(formularioid)
        .then((data) => {
          setEstadisticaDesempenoDocente(data);
        })
        .catch((error) => {
          console.error(
            "Error obteniendo estadísticas de desempeño docente:",
            error
          );
        })
        .finally(() => setLoadingDesempeno(false));
    }
  }, [formularioid]);

  // Estado general de carga (opcional: si necesitas un solo estado de carga)
  const loading = loadingEstadisticas || loadingDesempeno;

  return {
    estadisticas,
    estadisticaDesempenoDocente,
    loading, // O devuelve loadingEstadisticas y loadingDesempeno si necesitas más control
  };
};
