import { useEffect, useState } from "react";

import { toast } from "sonner";
import { handleError } from "@/app/utils/errorHandler";

import {
  fetchMesaDeAyudaDetails,
  createMesaDeAyuda,
  updateMesaDeAyuda,
} from "@/app/services/mesaAyudaServices";
import { MesaDeAyuda } from "@/app/types";

export const useMesaAyudaForm = (
  mesaDeAyudaId?: number,
  onMesaDeAyudaChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombresApellidos, setNombresApellidos] = useState("");
  const [correo, setCorreo] = useState("");
  const [numeroCelular, setNumeroCelular] = useState("");
  const [tipoUsuario, setTipoUsuario] = useState("");
  const [tema, setTema] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [prioridad, setPrioridad] = useState("");
  const [fechaHoraRegistro, setFechaHoraRegistro] = useState("");
  const [fechaHoraAtencion, setFechaHoraAtencion] = useState("");
  const [atendidoPor, setAtendidoPor] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mesaDeAyudaId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          const mesaDeAyuda = await fetchMesaDeAyudaDetails(mesaDeAyudaId);
          setNombresApellidos(mesaDeAyuda.nombres_apellidos);
          setCorreo(mesaDeAyuda.correo);
          setNumeroCelular(mesaDeAyuda.numero_celular);
          setTipoUsuario(mesaDeAyuda.tipo_usuario);
          setTema(mesaDeAyuda.tema);
          setDescripcion(mesaDeAyuda.descripcion);
          setPrioridad(mesaDeAyuda.prioridad);
          setFechaHoraRegistro(mesaDeAyuda.fecha_hora_registro);
          setFechaHoraAtencion(mesaDeAyuda.fecha_hora_atencion);
          setAtendidoPor(mesaDeAyuda.atendido_por);
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles de la solicitud"
          );
          handleError(error);
        } finally {
          setLoading(false);
        }
      };
      fetchDetails();
    } else {
      setNombresApellidos("");
      setCorreo("");
      setNumeroCelular("");
      setTipoUsuario("");
      setTema("");
      setDescripcion("");
      setPrioridad("");
      setFechaHoraAtencion("");
      setAtendidoPor("");
    }
  }, [mesaDeAyudaId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data: Partial<MesaDeAyuda> = {
        nombres_apellidos: nombresApellidos,
        correo: correo,
        numero_celular: numeroCelular,
        tipo_usuario: tipoUsuario,
        tema: tema,
        descripcion: descripcion,
        prioridad: prioridad,
        fecha_hora_atencion: fechaHoraAtencion,
        atendido_por: atendidoPor,
      };

      if (mesaDeAyudaId) {
        // Update logic
        await updateMesaDeAyuda({
          id_mesa_de_ayuda: mesaDeAyudaId,
          nombres_apellidos: nombresApellidos || "",
          correo: correo || "",
          numero_celular: numeroCelular || "",
          tipo_usuario: tipoUsuario || "",
          tema: tema || "",
          descripcion: descripcion || "",
          prioridad: prioridad || "",
          fecha_hora_atencion: fechaHoraAtencion || "",
          fecha_hora_registro: "", // Asegúrate de pasar la fecha de registro si es necesario
          atendido_por: atendidoPor || "",
          codigo: "", // Asegúrate de pasar el código si es necesario
        });
        toast.success("Solicitud actualizada correctamente");
      } else {
        // Create logic
        await createMesaDeAyuda(data);
        toast.success("Solicitud creada correctamente");
      }

      if (onSubmitSuccess) onSubmitSuccess();

      // Resetea los campos
      resetFormFields();
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar la solicitud");
    } finally {
      setLoading(false);
    }
  };

  const resetFormFields = () => {
    setNombresApellidos("");
    setCorreo("");
    setNumeroCelular("");
    setTipoUsuario("");
    setTema("");
    setDescripcion("");
    setPrioridad("");
    setFechaHoraAtencion("");
    setAtendidoPor("");
  };

  const handleCancel = () => {
    setNombresApellidos("");
    setCorreo("");
    setNumeroCelular("");
    setTipoUsuario("");
    setTema("");
    setDescripcion("");
    setPrioridad("");
    setFechaHoraAtencion("");
    setAtendidoPor("");
    if (onMesaDeAyudaChange) onMesaDeAyudaChange();
  };

  return {
    nombresApellidos,
    setNombresApellidos,
    correo,
    setCorreo,
    numeroCelular,
    setNumeroCelular,
    tipoUsuario,
    setTipoUsuario,
    tema,
    setTema,
    descripcion,
    setDescripcion,
    prioridad,
    setPrioridad,
    fechaHoraAtencion,
    setFechaHoraAtencion,
    atendidoPor,
    setAtendidoPor,
    fechaHoraRegistro,
    setFechaHoraRegistro,
    handleSubmit,
    loading,
    handleCancel,
  };
};
