import { useEffect, useState } from "react";
import {
  fetchDocenteDetails,
  createDocente,
  updateDocente,
} from "@/app/services/docenteService";
import { toast } from "sonner";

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
  const [estado, setEstado] = useState("");

  useEffect(() => {
    if (docenteId) {
      const fetchDetails = async () => {
        try {
          const docente = await fetchDocenteDetails(docenteId);
          setNombre(docente.nombre);
          setApellido(docente.apellido);
          setBiografia(docente.biografia);
          setDni(docente.dni);
          setGrado_academico(docente.grado_academico);
          setTelefono(docente.telefono);
          setCumpleanios(docente.cumpleanios);
          setEmail(docente.email);
          setEstado(docente.estado);
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los detalles del docente");
        }
      };
      fetchDetails();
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
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el docente");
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
    estado,
    setEstado,
    handleSubmit,
    handleCancel,
  };
};
