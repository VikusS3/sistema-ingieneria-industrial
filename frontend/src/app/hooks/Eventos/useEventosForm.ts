/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchEventoDetails,
  createEvento,
  updateEvento,
} from "@/src/app/services/eventoServices";
import { toast } from "sonner";
import { handleFetchError } from "@/src/app/utils/errorHandler";
import { useEventos } from "./useEventos";

export const useEventosForm = (
  eventoId?: number,
  onEventoChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [tipo, setTipo] = useState("");
  const [nombre, setNombre] = useState("");
  const [dia, setDia] = useState("");
  const [hora, setHora] = useState("");
  const [lugar, setLugar] = useState("");
  const [ponentes, setPonentes] = useState("");
  const [detalles, setDetalles] = useState("");
  const [estado, setEstado] = useState("");
  const [loading, setLoading] = useState(false);

  const { refetchEventos } = useEventos();

  const resetForm = () => {
    setTipo("");
    setNombre("");
    setDia("");
    setHora("");
    setLugar("");
    setPonentes("");
    setDetalles("");
    setEstado("");
  };

  useEffect(() => {
    if (!eventoId) {
      resetForm();
      return;
    }

    const fetchData = async () => {
      try {
        const evento = await fetchEventoDetails(eventoId);
        setTipo(evento.tipo);
        setNombre(evento.nombre);
        setDia(evento.dia);
        setHora(evento.hora);
        setLugar(evento.lugar);
        setPonentes(evento.ponentes);
        setDetalles(evento.detalles);
        setEstado(evento.estado);
      } catch (error: any) {
        handleFetchError(error);
      }
    };

    fetchData();
  }, [eventoId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (eventoId) {
        await updateEvento(
          eventoId,
          tipo,
          nombre,
          dia,
          hora,
          lugar,
          ponentes,
          detalles,
          estado
        );
        refetchEventos();
      } else {
        await createEvento(
          tipo,
          nombre,
          dia,
          hora,
          lugar,
          ponentes,
          detalles,
          estado
        );
        refetchEventos();
      }
      toast.success(eventoId ? "Evento actualizado" : "Evento creado");
      resetForm();
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al guardar el evento"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onEventoChange) {
      onEventoChange();
    }
    if (onSubmitSuccess) onSubmitSuccess();
  };
  return {
    tipo,
    setTipo,
    nombre,
    setNombre,
    dia,
    setDia,
    hora,
    setHora,
    lugar,
    setLugar,
    ponentes,
    setPonentes,
    detalles,
    setDetalles,
    estado,
    setEstado,
    loading,
    handleSubmit,
    handleCancel,
  };
};
