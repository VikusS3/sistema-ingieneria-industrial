import { days } from "@/app/constants/days";
import { fetchHorarioByDay } from "@/app/services/horarioServices";
import { Horario } from "@/app/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const useHorarioVisual = () => {
  const [horarios, setHorarios] = useState<Horario[]>([]);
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
        setHorarios(horariosData);
      } catch (error) {
        console.error(error);
        toast.error("No se pudieron cargar los horarios");
      } finally {
        setLoading(false);
      }
    };
    loadHorarios();
  }, []);

  return { horarios, loading };
};
