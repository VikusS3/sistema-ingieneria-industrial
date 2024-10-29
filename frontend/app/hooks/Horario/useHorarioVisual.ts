import { days } from "@/app/constants/days";
import { fetchHorarioByDay } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";

import Pusher from "pusher-js";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { env } from "process";
export const useHorarioVisual = () => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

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

  //configuracion de pusheer para que se actualice en tiempo real

  // useEffect(() => {
  //   const pusherKey = process.env.PUSHER_APP_KEY || "";
  //   const pusherCluster = process.env.PUSHER_APP_CLUSTER || "";
  //   const pusher = new Pusher(pusherKey, {
  //     cluster: pusherCluster, // Asegúrate de especificar el clúster
  //   });

  //   const channel = pusher.subscribe("horarios");

  //   channel.bind("HorarioActualizado", (data: Horario) => {
  //     // Actualiza la lista de horarios cuando se recibe el evento
  //     setHorarios((prevHorarios) => {
  //       const updatedHorarios = prevHorarios.map((horario) =>
  //         horario.id_horario === data.id_horario
  //           ? { ...horario, ...data }
  //           : horario
  //       );
  //       return updatedHorarios;
  //     });
  //   });

  //   // Limpia la suscripción al desmontar el componente
  //   return () => {
  //     channel.unbind_all();
  //     channel.unsubscribe();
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
  };
};
