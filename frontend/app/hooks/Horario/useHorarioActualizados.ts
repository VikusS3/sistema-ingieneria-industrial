import { fetchHorariosActualizados } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { useCallback, useEffect, useState } from "react";

export const useHorarioActualizados = () => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const cargarHorarios = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetchHorariosActualizados(
        currentPage,
        lastUpdated || undefined
      );
      setHorarios(response.data.data);
      setLastUpdated(response.lastUpdated); // Actualiza la marca de tiempo
      setTotalPages(response.data.last_page);
    } catch (error) {
      console.error("Error al cargar horarios:", error);
    } finally {
      setLoading(false);
    }
  }, [lastUpdated, currentPage]);

  // Polling con useEffect
  useEffect(() => {
    const interval = setInterval(() => {
      cargarHorarios();
    }, 30000); // Intervalo de (ajusta según sea necesario)

    return () => clearInterval(interval);
  }, [lastUpdated, cargarHorarios]);

  // Función para cambiar de página automáticamente con un solo intervalo
  useEffect(() => {
    if (totalPages > 1) {
      const timer = setInterval(() => {
        if (currentPage < totalPages) {
          setCurrentPage((prevPage) => prevPage + 1);
        } else {
          setCurrentPage(1); // Volver a la primera página si llega al final
        }
      }, 60000); // Cambia de página cada 10 segundos

      return () => clearInterval(timer); // Limpiar el intervalo al desmontar el componente
    }
  }, [currentPage, totalPages]);

  return { horarios, loading };
};
