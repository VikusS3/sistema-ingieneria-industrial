/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchDocenteDetails,
  createDocente,
  updateDocente,
} from "@/src/app/services/docenteService";
import { toast } from "sonner";
import { handleFetchError } from "@/src/app/utils/errorHandler";
import { useDocentes } from "./useDocentes";

export const useDocenteForm = (
  docenteId?: number,
  onDocenteChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [biografia, setBiografia] = useState("");
  const [dni, setDni] = useState("");
  const [grado_academico, setGrado_academico] = useState("");
  const [telefono, setTelefono] = useState("");
  const [cumpleanios, setCumpleanios] = useState("");
  const [email, setEmail] = useState("");
  const [contrato, setContrato] = useState("");
  const [estado, setEstado] = useState("");
  const [loading, setLoading] = useState(false);

  const { refetchDocentes } = useDocentes();

  const resetForm = () => {
    setNombre("");
    setApellido("");
    setBiografia("");
    setDni("");
    setGrado_academico("");
    setTelefono("");
    setCumpleanios("");
    setEmail("");
    setEstado("");
  };

  useEffect(() => {
    if (!docenteId) {
      resetForm();
      return;
    }

    const fetchDetails = async () => {
      try {
        const docenteData = await fetchDocenteDetails(docenteId);
        setNombre(docenteData.nombre);
        setApellido(docenteData.apellido);
        setBiografia(docenteData.biografia);
        setDni(docenteData.dni);
        setGrado_academico(docenteData.grado_academico);
        setTelefono(docenteData.telefono);
        setCumpleanios(docenteData.cumpleanios);
        setEmail(docenteData.email);
        setContrato(docenteData.contrato);
        setEstado(docenteData.estado);
      } catch (error) {
        handleFetchError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [docenteId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (docenteId) {
        await updateDocente(
          docenteId,
          nombre,
          apellido,
          biografia,
          dni,
          grado_academico,
          telefono,
          cumpleanios,
          email,
          contrato,
          estado
        );
        refetchDocentes(); // Refrescar la lista de docentes después de actualizar
      } else {
        await createDocente(
          nombre,
          apellido,
          biografia,
          dni,
          grado_academico,
          telefono,
          cumpleanios,
          email,
          contrato,
          estado
        );
        refetchDocentes(); // Refrescar la lista de docentes después de crear
      }
      toast.success(
        docenteId
          ? "Docente actualizado exitosamente"
          : "Docente creado exitosamente"
      );
      resetForm();
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al guardar el docente"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onDocenteChange) onDocenteChange();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  return {
    nombre,
    setNombre,
    apellido,
    setApellido,
    biografia,
    setBiografia,
    dni,
    setDni,
    grado_academico,
    setGrado_academico,
    telefono,
    setTelefono,
    cumpleanios,
    setCumpleanios,
    email,
    setEmail,
    contrato,
    setContrato,
    estado,
    setEstado,
    handleSubmit,
    loading,
    handleCancel,
  };
};
