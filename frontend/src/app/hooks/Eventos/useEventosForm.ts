/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchEventoDetails,
  createEvento,
  updateEvento,
} from "@/src/app/services/eventoServices";
import { toast } from "sonner";
import { handleError } from "@/src/app/utils/errorHandler";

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

  useEffect(() => {
    if (eventoId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (eventoId) {
            const evento = await fetchEventoDetails(eventoId);
            setTipo(evento.tipo);
            setNombre(evento.nombre);
            setDia(evento.dia);
            setHora(evento.hora);
            setLugar(evento.lugar);
            setPonentes(evento.ponentes);
            setDetalles(evento.detalles);
            setEstado(evento.estado);
          } else {
            setTipo("");
            setNombre("");
            setDia("");
            setHora("");
            setLugar("");
            setPonentes("");
            setDetalles("");
            setEstado("");
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del evento"
          );
          handleError(error);
        } finally {
          setLoading(false);
        }
      };
      if (eventoId) {
        fetchDetails();
      }
    } else {
      setTipo("");
      setNombre("");
      setDia("");
      setHora("");
      setLugar("");
      setPonentes("");
      setDetalles("");
      setEstado("");
    }
  }, [eventoId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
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
        toast.success("Evento actualizado correctamente");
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
        toast.success("Evento creado correctamente");
      }
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
      setTipo("");
      setNombre("");
      setDia("");
      setHora("");
      setLugar("");
      setPonentes("");
      setDetalles("");
      setEstado("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el evento");
      handleError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setTipo("");
    setNombre("");
    setDia("");
    setHora("");
    setLugar("");
    setPonentes("");
    setDetalles("");
    setEstado("");
    if (onEventoChange) {
      onEventoChange();
    }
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
