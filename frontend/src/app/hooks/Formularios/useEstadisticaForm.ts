import { useState, useEffect } from "react";
import { EstadisticasEncuestaResponse } from "../../types";
import { obtenerEstadisticasEncuesta } from "../../services/estadisticaEncuestaServices";

export const useEstadisticaForm = (formularioid: number | null) => {
  const [estadisticas, setEstadisticas] =
    useState<EstadisticasEncuestaResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (formularioid !== null) {
      // Solo hacer la llamada si el formularioId no es null
      obtenerEstadisticasEncuesta(formularioid)
        .then((data) => {
          setEstadisticas(data);
          setLoading(false);
        })
        .catch((error) => {
          console.error(error);
          setLoading(false);
        });
    }
  }, [formularioid]); // Dependencia en formularioid para realizar la llamada

  return { estadisticas, loading };
};
