import { INTERVALS } from "@/app/lib/intervalConfig";
import { fetchHorariosActualizados } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { useCallback, useEffect, useState } from "react";

export const useHorarioActualizados = () => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [hasData, setHasData] = useState(true);

  const isWeekend = useCallback(() => {
    const today = new Date().getDay();
    console.log("today", today);
    return today === 0 || today === 6; // Domingo (0) o sábado (6)
  }, []);

  const getPollingInterval = useCallback(() => {
    return isWeekend() ? INTERVALS.polling.weekend : INTERVALS.polling.weekday; // 1 minuto en fin de semana, 10 minutos entre semana
  }, [isWeekend]);

  const getPageInterval = useCallback(() => {
    return isWeekend()
      ? INTERVALS.pagination.weekend
      : INTERVALS.pagination.weekday; // 2 minutos en fin de semana, 20 minutos entre semana
  }, [isWeekend]);

  const cargarHorarios = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetchHorariosActualizados(
        currentPage,
        lastUpdated || undefined
      );

      if (response.data.data.length === 0) {
        setHasData(false);
      }
      setHorarios(response.data.data);
      setLastUpdated(response.lastUpdated); // Actualiza la marca de tiempo
      setTotalPages(response.data.last_page);
    } catch (error) {
      console.error("Error al cargar horarios:", error);
    } finally {
      setLoading(false);
    }
  }, [lastUpdated, currentPage]);

  // Carga inicial inmediata
  useEffect(() => {
    cargarHorarios(); // Llama a cargarHorarios inmediatamente al montar el componente
  }, [cargarHorarios]);

  // Polling con useEffect
  useEffect(() => {
    if (hasData) {
      const interval = setInterval(() => {
        cargarHorarios();
      }, getPollingInterval()); // Intervalo de (ajusta según sea necesario)

      return () => clearInterval(interval);
    }
  }, [lastUpdated, cargarHorarios, hasData, getPollingInterval]);

  // Función para cambiar de página automáticamente con un solo intervalo
  useEffect(() => {
    if (totalPages > 1) {
      const timer = setInterval(() => {
        if (currentPage < totalPages) {
          setCurrentPage((prevPage) => prevPage + 1);
        } else {
          setCurrentPage(1); // Volver a la primera página si llega al final
        }
      }, getPageInterval()); // Cambia de página cada minuto (ajusta según sea necesario)

      return () => clearInterval(timer); // Limpiar el intervalo al desmontar el componente
    }
  }, [currentPage, totalPages, getPageInterval]);

  return { horarios, loading };
};
