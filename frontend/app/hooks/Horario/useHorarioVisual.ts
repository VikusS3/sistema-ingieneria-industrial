import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { fetchHorarioByDay } from "@/app/services/horarioServices";
import { days } from "@/app/constants/days";
import { Horario } from "@/app/types";

export const useHorarioVisual = (autoPaginate: boolean) => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString()
  );
  const [cachedPages, setCachedPages] = useState<{ [key: number]: Horario[] }>(
    {}
  );

  const day = days[new Date().getDay()];
  const capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1);

  // Obtener la fecha actual
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yyyy = today.getFullYear();
  const date = `${dd}/${mm}/${yyyy}`;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getDay = () => {
    return days[new Date().getDay()];
  };

  const loadHorarios = useCallback(async () => {
    const diaActual = getDay();
    // Comprobar si ya tenemos los datos en caché
    if (cachedPages[currentPage]) {
      setHorarios(cachedPages[currentPage]);
      setLoading(false);
      return;
    }
    try {
      const horariosData = await fetchHorarioByDay(diaActual, currentPage);
      setHorarios(horariosData.data);
      setTotalPages(horariosData.last_page);
      setCachedPages((prevCache) => ({
        ...prevCache,
        [currentPage]: horariosData.data,
      }));
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los horarios");
    } finally {
      setLoading(false);
    }
  }, [currentPage, cachedPages]);

  useEffect(() => {
    loadHorarios();
  }, [currentPage, loadHorarios]);

  // Función para cambiar de página automáticamente con un solo intervalo
  useEffect(() => {
    if (autoPaginate) {
      const timer = setInterval(() => {
        if (currentPage < totalPages) {
          setCurrentPage((prevPage) => prevPage + 1);
        } else {
          setCurrentPage(1); // Volver a la primera página si llega al final
        }
      }, 10000); // Cambia de página cada 10 segundos

      return () => clearInterval(timer); // Limpiar el intervalo al desmontar el componente
    }
  }, [autoPaginate, currentPage, totalPages]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    horarios,
    loading,
    currentPage,
    handlePageChange,
    totalPages,
    currentTime,
    capitalizedDay,
    date,
  };
};
