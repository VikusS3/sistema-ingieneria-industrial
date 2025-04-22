/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchDelegadoDetails,
  createDelegado,
  updateDelegado,
} from "@/src/app/services/delegadoServices";
import { toast } from "sonner";
import { fetchSemestres } from "@/src/app/services/semestreServices";
import { Semestre } from "@/src/app/types/Semestre";
import { handleFetchError } from "@/src/app/utils/errorHandler";
import { useDelegados } from "./useDelegado";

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

  const { refetchDelegados } = useDelegados();
  const resetForm = () => {
    setNombre("");
    setDni("");
    setTelefono("");
    setSemestre("");
    setEmail("");
    setEstado("");
  };

  useEffect(() => {
    if (!delegadoId) {
      resetForm();
      return;
    }

    const fetchDetails = async () => {
      try {
        const delegadoData = await fetchDelegadoDetails(delegadoId);
        setNombre(delegadoData.nombre);
        setDni(delegadoData.dni);
        setTelefono(delegadoData.telefono);
        setSemestre(delegadoData.semestre);
        setEmail(delegadoData.email);
        setEstado(delegadoData.estado);
      } catch (error) {
        handleFetchError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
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
        refetchDelegados();
      } else {
        await createDelegado(nombre, dni, telefono, semestre, email, estado);
        refetchDelegados();
      }
      toast.success(
        delegadoId
          ? "Delegado actualizado exitosamente"
          : "Delegado creado exitosamente"
      );
      resetForm();
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Error al guardar el aula"
      );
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
    resetForm();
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
