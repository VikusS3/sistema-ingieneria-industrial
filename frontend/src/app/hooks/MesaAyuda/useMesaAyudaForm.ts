/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { handleError } from "@/src/app/utils/errorHandler";
import {
  fetchMesaDeAyudaDetails,
  createMesaDeAyuda,
  updateMesaDeAyuda,
} from "@/src/app/services/mesaAyudaServices";
import { MesaDeAyuda } from "../../types/MesaDeAyuda";
import {
  EMAIL_STORAGE_KEY,
  TIME_STORAGE_KEY,
} from "@/src/app/constants/mesaDeAyuda";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useMesaAyuda } from "./useMesaAyuda";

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
  const [calificacion, setCalificacion] = useState("");
  const [informacion_de_tecnico, setInformacionDeTecnico] = useState("");
  const [estado, setEstado] = useState("");
  const [loading, setLoading] = useState(false);

  const { refetchMesaAyuda } = useMesaAyuda();

  const [solicitudDetails, setSolicitudDetails] = useState<
    Partial<MesaDeAyuda>
  >({});

  const MySwal = withReactContent(Swal);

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
    setCalificacion("");
    setInformacionDeTecnico("");
    setEstado("");
  };

  useEffect(() => {
    if (!mesaDeAyudaId) {
      resetFormFields();
      return;
    }

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const mesaAyuda = await fetchMesaDeAyudaDetails(mesaDeAyudaId);
        setNombresApellidos(mesaAyuda.nombres_apellidos);
        setCorreo(mesaAyuda.correo);
        setNumeroCelular(mesaAyuda.numero_celular);
        setTipoUsuario(mesaAyuda.tipo_usuario);
        setTema(mesaAyuda.tema);
        setDescripcion(mesaAyuda.descripcion);
        setPrioridad(mesaAyuda.prioridad);
        setFechaHoraAtencion(mesaAyuda.fecha_hora_atencion);
        setAtendidoPor(mesaAyuda.atendido_por);
        setCalificacion(mesaAyuda.calificacion);
        setInformacionDeTecnico(mesaAyuda.informacion_de_tecnico);
        setEstado(mesaAyuda.estado);
      } catch (error: any) {
        handleError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [mesaDeAyudaId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const lastSubmittedEmail = localStorage.getItem(EMAIL_STORAGE_KEY);
    const lastSubmittedTime = localStorage.getItem(TIME_STORAGE_KEY);
    const currentTime = new Date().getTime();

    if (
      lastSubmittedEmail === correo &&
      lastSubmittedTime &&
      currentTime - parseInt(lastSubmittedTime) < 5 * 60 * 1000
    ) {
      toast.error(
        "Ya has enviado una solicitud recientemente, por favor espera unos minutos antes de enviar otra solicitud"
      );
      setLoading(false);
      return;
    }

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
        informacion_de_tecnico: informacion_de_tecnico,
        calificacion: calificacion,
        estado: estado,
      };

      if (mesaDeAyudaId) {
        const obtenerFechaHoraPeruana = () => {
          const fechaActual = new Date().toLocaleString("es-PE", {
            timeZone: "America/Lima",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false, // Formato 24 horas
          });

          // Formatear fecha y hora
          const [fecha, hora] = fechaActual.replace(/,/g, "").split(" ");
          const [dia, mes, anio] = fecha.split("/");

          return `${anio}-${mes}-${dia} ${hora}`;
        };

        await updateMesaDeAyuda({
          id_mesa_de_ayuda: mesaDeAyudaId,
          nombres_apellidos: nombresApellidos || "",
          correo: correo || "",
          numero_celular: numeroCelular || "",
          tipo_usuario: tipoUsuario || "",
          tema: tema || "",
          descripcion: descripcion || "",
          prioridad: prioridad || "",
          fecha_hora_atencion: fechaHoraAtencion || obtenerFechaHoraPeruana(),
          fecha_hora_registro: "",
          atendido_por: atendidoPor || "",
          codigo: "",
          informacion_de_tecnico: informacion_de_tecnico || "",
          calificacion: calificacion || "",
          estado: estado || "",
        });
        refetchMesaAyuda();
        setSolicitudDetails(data); //! posiblemente esto la malogre
        toast.success("Solicitud actualizada correctamente");
      } else {
        // Create logic
        await createMesaDeAyuda(data);
        setSolicitudDetails(data);

        //usar SweetAlert2 para mostrar la información de la solicitud
        MySwal.fire({
          title: "<strong>Solicitud enviada</strong>",
          html: `
            <div style="text-align: left;">
              <p><strong>Nombre:</strong> ${nombresApellidos}</p>
              <p><strong>Correo:</strong> ${correo}</p>
              <p><strong>Número de celular:</strong> ${numeroCelular}</p>
              <p><strong>Tipo de usuario:</strong> ${tipoUsuario}</p>
              <p><strong>Tema:</strong> ${tema}</p>
              <p><strong>Descripción:</strong> ${descripcion}</p>
              <p><strong>Prioridad:</strong> ${prioridad}</p>
            </div>
          `,
          icon: "success",
          confirmButtonText: "Aceptar",
        });
      }

      if (onSubmitSuccess) onSubmitSuccess();

      // Resetea los campos
      resetFormFields();

      localStorage.setItem(EMAIL_STORAGE_KEY, correo);
      localStorage.setItem(TIME_STORAGE_KEY, currentTime.toString());
    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Error al guardar la solicitud");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetFormFields();
    if (onMesaDeAyudaChange) onMesaDeAyudaChange();
    if (onSubmitSuccess) onSubmitSuccess();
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
    calificacion,
    setCalificacion,
    informacion_de_tecnico,
    setInformacionDeTecnico,
    estado,
    setEstado,
    solicitudDetails,
    setSolicitudDetails,
    handleSubmit,
    loading,
    handleCancel,
  };
};
