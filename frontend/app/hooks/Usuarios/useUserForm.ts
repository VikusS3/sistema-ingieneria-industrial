import { useEffect, useState } from "react";
import {
  fetchUsuarioDetails,
  createUsuario,
  updateUsuario,
} from "@/app/services/usuarioServices";
import { toast } from "sonner";

export const useUserForm = (
  usuarioId?: number,
  onUsuarioChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [dni, setDni] = useState("");
  const [rol, setRol] = useState("");
  const [estado, setEstado] = useState("");

  useEffect(() => {
    if (usuarioId) {
      const fetchDetails = async () => {
        try {
          const usuario = await fetchUsuarioDetails(usuarioId);
          setNombre(usuario.nombre);
          setApellido(usuario.apellido);
          setEmail(usuario.correo);
          setDni(usuario.dni);
          setRol(usuario.rol);
          setEstado(usuario.estado);
        } catch (error) {
          console.error(error);
          toast.error("Error al cargar los detalles del usuario");
        }
      };
      fetchDetails();
    } else {
      setNombre("");
      setApellido("");
      setEmail("");
      setDni("");
      setRol("");
    }
  }, [usuarioId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (usuarioId) {
        await updateUsuario(
          usuarioId,
          nombre,
          apellido,
          email,
          dni,
          rol,
          estado
        );
        toast.success("Usuario actualizado correctamente");
      } else {
        await createUsuario(nombre, apellido, email, dni, rol, estado);
        toast.success("Usuario creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setNombre("");
      setApellido("");
      setEmail("");
      setDni("");
      setRol("");
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar el usuario");
    }
  };

  const handleCancel = () => {
    setNombre("");
    setApellido("");
    setEmail("");
    setDni("");
    setRol("");
  };

  return {
    nombre,
    apellido,
    email,
    dni,
    rol,
    estado,
    setEstado,
    setNombre,
    setApellido,
    setEmail,
    setDni,
    setRol,
    handleSubmit,
    handleCancel,
  };
};
