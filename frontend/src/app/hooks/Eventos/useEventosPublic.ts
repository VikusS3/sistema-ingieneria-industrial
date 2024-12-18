import { useState, useEffect, useCallback } from "react";
import { fetchEventosAll } from "@/src/app/services/eventoServices";
import { Eventos } from "@/src/app/types";
import { toast } from "sonner";

export const useEventosPublic = (
  shouldRefresh: boolean
  // onEventoChange: (id?: number) => void
) => {
  const [eventos, setEventos] = useState<Eventos[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEventos = useCallback(async () => {
    try {
      const eventosData = await fetchEventosAll();
      setEventos(eventosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los eventos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEventos();
  }, [shouldRefresh, loadEventos]);

  return {
    eventos,
    loading,
  };
};
