import { useEffect, useState } from "react";
import {
  fetchDelegadoDetails,
  createDelegado,
  updateDelegado,
} from "@/app/services/delegadoServices";
import { toast } from "sonner";

export const useDelegadoForm = (
  delegadoId?: number,
  onDelegadoChange?: (id?: number) => void
) => {
  const [nombre, setNombre] = useState("");
  const [dni, setDni] = useState("");
  const [telefono, setTelefono] = useState("");
  const [semestre, setSemestre] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (delegadoId) {
      const fetchDetails = async () => {
        try {
          const delegado = await fetchDelegadoDetails(delegadoId);
          setNombre(delegado.nombre);
          setDni(delegado.dni);
          setTelefono(delegado.telefono);
          setSemestre(delegado.semestre);
          setEmail(delegado.email);
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los detalles del delegado");
        }
      };
      fetchDetails();
    } else {
      setNombre("");
      setDni("");
      setTelefono("");
      setSemestre("");
      setEmail("");
    }
  }, [delegadoId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (delegadoId) {
        await updateDelegado(
          delegadoId,
          nombre,
          dni,
          telefono,
          semestre,
          email
        );
        toast.success("Delegado actualizado correctamente");
      } else {
        await createDelegado(nombre, dni, telefono, semestre, email);
        toast.success("Delegado creado correctamente");
      }
      if (onDelegadoChange) onDelegadoChange();
      setNombre("");
      setDni("");
      setTelefono("");
      setEmail("");
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el delegado");
    }
  };

  const handleCancel = () => {
    setNombre("");
    setDni("");
    setTelefono("");
    setEmail("");
    if (onDelegadoChange) onDelegadoChange();
  };

  return {
    nombre,
    setNombre,
    dni,
    setDni,
    telefono,
    setTelefono,
    email,
    semestre,
    setSemestre,
    setEmail,
    handleSubmit,
    handleCancel,
  };
};
