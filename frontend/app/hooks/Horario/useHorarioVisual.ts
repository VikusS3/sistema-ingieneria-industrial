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

  const getDay = () => {
    const fecha = new Date();
    return days[fecha.getDay()];
  };

  useEffect(() => {
    const loadHorarios = async () => {
      const diaActual = getDay();
      try {
        const horariosData = await fetchHorarioByDay(diaActual);
        setHorarios(horariosData.data);
        setTotalPages(horariosData.current_page);
      } catch (error) {
        console.error(error);
        toast.error("No se pudieron cargar los horarios");
      } finally {
        setLoading(false);
      }
    };
    loadHorarios();
  }, [currentPage]);

  //   // Cambia de página automáticamente cada 5 segundos
  //   useEffect(() => {
  //     const interval = setInterval(() => {
  //       setCurrentPage((prevPage) => {
  //         const nextPage = prevPage + 1;
  //         return nextPage > totalPages ? 1 : nextPage; // Si supera el total, reinicia a la página 1
  //       });
  //     }, 5000); // Cambiar de página cada 5 segundos

  //     return () => clearInterval(interval); // Limpiar el intervalo al desmontar el componente
  //   }, [totalPages]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return { horarios, loading, currentPage, handlePageChange, totalPages };
};
