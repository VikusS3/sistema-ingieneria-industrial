import { days } from "@/app/constants/days";
import { fetchHorarioByDay } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useHorarioVisual = () => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString()
  );

  const day = days[new Date().getDay()];
  const capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const getDay = () => {
    const fecha = new Date();
    return days[fecha.getDay()];
  };

  const loadHorarios = async () => {
    const diaActual = getDay();
    try {
      const horariosData = await fetchHorarioByDay(diaActual);
      setHorarios(horariosData.data);
      setTotalPages(horariosData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los horarios");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    loadHorarios();
  }, [currentPage]);

  // // Función para manejar el streaming de datos
  // useEffect(() => {
  //   const eventSource = new EventSource(
  //     `${api.defaults.baseURL}/horario-streaming/stream`
  //   );

  //   eventSource.onmessage = (event) => {
  //     const updatedHorarios = JSON.parse(event.data);
  //     setHorarios(updatedHorarios); // Actualiza el estado con los horarios recibidos
  //   };

  //   eventSource.onerror = (error) => {
  //     console.error("Error en la conexión SSE:", error);
  //     toast.error("Error en la conexión a la actualización de horarios");
  //     eventSource.close(); // Cierra la conexión si hay un error
  //   };

  //   // Limpiar el efecto
  //   return () => {
  //     eventSource.close();
  //   };
  // }, []);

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
  };
};
