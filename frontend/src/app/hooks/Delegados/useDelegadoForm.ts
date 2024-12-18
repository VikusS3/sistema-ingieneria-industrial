/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchDelegadoDetails,
  createDelegado,
  updateDelegado,
} from "@/src/app/services/delegadoServices";
import { toast } from "sonner";
import { fetchSemestres } from "@/src/app/services/semestreServices";
import { Semestre } from "@/src/app/types";

export const useDelegadoForm = (
  delegadoId?: number,
  onDelegadoChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [telefono, setTelefono] = useState("");
  const [semestre, setSemestre] = useState("");
  const [email, setEmail] = useState("");
  const [semestres, setSemestres] = useState<Semestre[]>([]);
  const [estado, setEstado] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (delegadoId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (delegadoId) {
            const delegado = await fetchDelegadoDetails(delegadoId);
            setNombre(delegado.nombre);
            setDni(delegado.dni);
            setTelefono(delegado.telefono);
            setSemestre(delegado.semestre);
            setEmail(delegado.email);
            setEstado(delegado.estado);
          } else {
            setNombre("");
            setDni("");
            setTelefono("");
            setSemestre("");
            setEmail("");
            setEstado("");
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del delegado"
          );
        } finally {
          setLoading(false);
        }
      };
      if (delegadoId) fetchDetails();
    } else {
      setNombre("");
      setDni("");
      setTelefono("");
      setSemestre("");
      setEmail("");
      setEstado("");
    }
  }, [delegadoId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (delegadoId) {
        await updateDelegado(
          delegadoId,
          nombre,
          dni,
          telefono,
          semestre,
          email,
          estado
        );
        toast.success("Delegado actualizado correctamente");
      } else {
        await createDelegado(nombre, dni, telefono, semestre, email, estado);
        toast.success("Delegado creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setNombre("");
      setDni("");
      setTelefono("");
      setEmail("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el delegado");
    } finally {
      setLoading(false);
    }
  };

  const loadSemestres = async () => {
    try {
      const semestresData = await fetchSemestres();
      setSemestres(semestresData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los semestres");
    }
  };

  useEffect(() => {
    loadSemestres();
  }, []);

  const handleCancel = () => {
    setNombre("");
    setDni("");
    setTelefono("");
    setSemestre("");
    setEmail("");
    if (onDelegadoChange) onDelegadoChange();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  return {
    nombre,
    setNombre,
    dni,
    setDni,
    telefono,
    setTelefono,
    email,
    setEstado,
    estado,
    loading,
    semestre,
    semestres,
    loadSemestres,
    setSemestre,
    setEmail,
    handleSubmit,
    handleCancel,
  };
};
