/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import {
  fetchUsuarioDetails,
  createUsuario,
  updateUsuario,
} from "@/src/app/services/usuarioServices";
import { toast } from "sonner";
import { useUsuarios } from "./useUser";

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
  const [loading, setLoading] = useState(false);

  const { refetchUsuarios } = useUsuarios();

  useEffect(() => {
    if (usuarioId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          const usuario = await fetchUsuarioDetails(usuarioId);
          setNombre(usuario.nombre);
          setApellido(usuario.apellido);
          setEmail(usuario.correo);
          setDni(usuario.dni);
          setRol(usuario.rol);
          setEstado(usuario.estado);
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del usuario"
          );
        } finally {
          setLoading(false);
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
    setLoading(true);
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
        refetchUsuarios();
        toast.success("Usuario actualizado correctamente");
      } else {
        await createUsuario(nombre, apellido, email, dni, rol, estado);
        refetchUsuarios();
        toast.success("Usuario creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();
      setNombre("");
      setApellido("");
      setEmail("");
      setDni("");
      setRol("");
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar el usuario");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setNombre("");
    setApellido("");
    setEmail("");
    setDni("");
    setRol("");
    if (onUsuarioChange) onUsuarioChange();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  return {
    nombre,
    apellido,
    email,
    dni,
    rol,
    estado,
    loading,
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
