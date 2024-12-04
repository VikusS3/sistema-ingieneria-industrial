import { days } from "@/app/constants/days";
import { fetchHorarioByDay } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

export const useHorarioVisual = (autoPaginate: boolean) => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString()
  );

  const day = days[new Date().getDay()];
  const capitalizedDay = day.charAt(0).toUpperCase() + day.slice(1);

  //obtener el dia actual ejemplo 06/09/2021
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, "0");
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const yyyy = today.getFullYear();
  const date = dd + "/" + mm + "/" + yyyy;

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

  const loadHorarios = useCallback(async () => {
    const diaActual = getDay();
    try {
      const horariosData = await fetchHorarioByDay(diaActual, currentPage);
      setHorarios(horariosData.data);
      setTotalPages(horariosData.last_page);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los horarios");
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    loadHorarios();
  }, [currentPage, loadHorarios]);

  //funcion para cambiar de pagina automaticamente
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
