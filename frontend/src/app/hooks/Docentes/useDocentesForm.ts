/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchDocenteDetails,
  createDocente,
  updateDocente,
} from "@/src/app/services/docenteService";
import { toast } from "sonner";
import { handleError } from "@/src/app/utils/errorHandler";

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

  useEffect(() => {
    if (docenteId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (docenteId) {
            const docente = await fetchDocenteDetails(docenteId);
            setNombre(docente.nombre);
            setApellido(docente.apellido);
            setBiografia(docente.biografia);
            setDni(docente.dni);
            setGrado_academico(docente.grado_academico);
            setTelefono(docente.telefono);
            setCumpleanios(docente.cumpleanios);
            setEmail(docente.email);
            setContrato(docente.contrato);
            setEstado(docente.estado);
          } else {
            setNombre("");
            setApellido("");
            setBiografia("");
            setDni("");
            setGrado_academico("");
            setTelefono("");
            setCumpleanios("");
            setEmail("");
            setEstado("");
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del docente"
          );
          handleError(error);
        } finally {
          setLoading(false);
        }
      };
      if (docenteId) fetchDetails();
    } else {
      setNombre("");
      setApellido("");
      setBiografia("");
      setDni("");
      setGrado_academico("");
      setTelefono("");
      setCumpleanios("");
      setEmail("");
      setEstado("");
    }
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
        toast.success("Docente actualizado correctamente");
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
        toast.success("Docente creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setNombre("");
      setApellido("");
      setBiografia("");
      setDni("");
      setGrado_academico("");
      setTelefono("");
      setCumpleanios("");
      setEmail("");
      setEstado("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el docente");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setNombre("");
    setApellido("");
    setBiografia("");
    setDni("");
    setGrado_academico("");
    setTelefono("");
    setCumpleanios("");
    setEmail("");
    setEstado("");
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
