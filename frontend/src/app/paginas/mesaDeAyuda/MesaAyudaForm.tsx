"use client";
import { useMesaAyudaForm } from "@/src/app/hooks/MesaAyuda/useMesaAyudaForm";
import { useEffect } from "react";

interface MesaAyudaFormProps {
  mesaDeAyudaId?: number; // Para distinguir entre crear y editar
  onMesaDeAyudaChange?: (id?: number) => void; // Prop para notificar al padre que se cambió el docente
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el docente
  editableFields?: string[]; // Lista de campos editables
  className?: string;
}

export const MesaAyudaForm: React.FC<MesaAyudaFormProps> = ({
  mesaDeAyudaId,
  onMesaDeAyudaChange,
  onSubmitSuccess,
  editableFields = [], // Lista de campos editables
  className,
}) => {
  const {
    nombresApellidos,
    correo,
    numeroCelular,
    tipoUsuario,
    tema,
    descripcion,
    prioridad,
    fechaHoraAtencion,
    atendidoPor,
    fechaHoraRegistro,
    calificacion,
    informacion_de_tecnico,
    estado,
    setEstado,
    setInformacionDeTecnico,
    setCalificacion,
    setFechaHoraRegistro,
    handleCancel,
    handleSubmit,
    setNombresApellidos,
    setCorreo,
    setNumeroCelular,
    setTipoUsuario,
    setTema,
    setDescripcion,
    setPrioridad,
    setFechaHoraAtencion,
    setAtendidoPor,
    loading,
  } = useMesaAyudaForm(mesaDeAyudaId, onMesaDeAyudaChange, onSubmitSuccess);

  // Helper para verificar si un campo es editable
  const isEditable = (fieldName: string) => editableFields.includes(fieldName);

  //un useEffect que transforme la fechaHoraAtencion en hora peruana
  useEffect(() => {
    // Obtener la fecha y hora en la zona horaria de Perú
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

    // Formatear a 'YYYY-MM-DD HH:mm:ss'
    const [fecha, hora] = fechaActual.replace(/,/g, "").split(" ");
    const [dia, mes, anio] = fecha.split("/");
    const fechaHoraPeruana = `${anio}-${mes}-${dia} ${hora}`;

    setFechaHoraAtencion(fechaHoraPeruana);
  }, [setFechaHoraAtencion]);

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-4 ${className}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="nombresApellidos">Nombres y Apellidos</label>
          <input
            type="text"
            id="nombresApellidos"
            value={nombresApellidos}
            onChange={(e) => setNombresApellidos(e.target.value)}
            required
            disabled={!isEditable("nombresApellidos") || loading}
            className="w-full p-2 border border-gray-400 rounded"
            autoComplete="off"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="correo">Correo</label>
          <input
            type="email"
            id="correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
            disabled={!isEditable("correo") || loading}
            className="w-full p-2 border border-gray-400 rounded"
            autoComplete="off"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="numeroCelular">Celular</label>
          <input
            type="text"
            id="numeroCelular"
            value={numeroCelular}
            onChange={(e) => setNumeroCelular(e.target.value)}
            required
            pattern="^\d{9}$"
            maxLength={9}
            disabled={!isEditable("numeroCelular") || loading}
            className="w-full p-2 border border-gray-400 rounded"
            autoComplete="off"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="tipoUsuario">Tipo de Usuario</label>
          <select
            id="tipoUsuario"
            value={tipoUsuario}
            onChange={(e) => setTipoUsuario(e.target.value)}
            required
            disabled={!isEditable("tipoUsuario") || loading}
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="">Seleccione una opcion</option>
            <option value="alumno">Alumno</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="tema">Asunto de Solicitud</label>
          <input
            type="text"
            id="tema"
            value={tema}
            onChange={(e) => setTema(e.target.value)}
            required
            disabled={!isEditable("tema") || loading}
            className="w-full p-2 border border-gray-400 rounded"
            autoComplete="off"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="prioridad">Prioridad</label>

          <select
            id="prioridad"
            value={prioridad}
            onChange={(e) => setPrioridad(e.target.value)}
            required
            disabled={!isEditable("prioridad") || loading}
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="">Seleccione una opción</option>
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
        </div>

        {isEditable("fechaHoraRegistro") && (
          <div className="flex flex-col gap-2">
            <label htmlFor="fechaHoraRegistro">Fecha y Hora de Registro</label>
            <input
              type="text"
              id="fechaHoraRegistro"
              value={fechaHoraRegistro || new Date().toLocaleString()}
              onChange={(e) => setFechaHoraRegistro(e.target.value)}
              required
              disabled={!isEditable("fechaHoraRegistro") || loading}
              className="w-full p-2 border border-gray-400 rounded"
            />
          </div>
        )}

        {isEditable("fechaHoraAtencion") && (
          <div className="flex flex-col gap-2">
            <label htmlFor="fechaHoraAtencion">Fecha y Hora de Atención</label>
            <input
              type="text"
              id="fechaHoraAtencion"
              value={fechaHoraAtencion}
              onChange={(e) => setFechaHoraAtencion(e.target.value)}
              required
              disabled={!isEditable("fechaHoraAtencion") || loading}
              readOnly
              className="w-full p-2 border border-gray-400 rounded"
            />
          </div>
        )}
        {isEditable("atendidoPor") && (
          <div className="flex flex-col gap-2">
            <label htmlFor="atendidoPor">Atendido Por</label>
            <input
              type="text"
              id="atendidoPor"
              value={atendidoPor}
              onChange={(e) => setAtendidoPor(e.target.value)}
              required
              disabled={!isEditable("atendidoPor") || loading}
              className="w-full p-2 border border-gray-400 rounded"
            />
          </div>
        )}

        {isEditable("estado") && (
          <div className="flex flex-col gap-2">
            <label htmlFor="estado">Estado</label>
            <select
              id="estado"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              required
              disabled={!isEditable("estado") || loading}
              className="w-full p-2 border border-gray-400 rounded"
            >
              <option value="abierto">Abierto</option>
              <option value="cerrado">Cerrado</option>
            </select>
          </div>
        )}

        {isEditable("calificacion") && (
          <div className="flex flex-col gap-2">
            <label htmlFor="calificacion">Calificación</label>
            <select
              id="calificacion"
              value={calificacion}
              onChange={(e) => setCalificacion(e.target.value)}
              required
              disabled={!isEditable("calificacion") || loading}
              className="w-full p-2 border border-gray-400 rounded"
            >
              <option value="">Seleccione una opción</option>
              <option value="satisfecho">Satisfecho</option>
              <option value="insatisfecho">Insatisfecho</option>
              <option value="totalmente satisfecho">
                Totalmente Satisfecho
              </option>
              <option value="totalmente insatisfecho">
                Totalmente Insatisfecho
              </option>
            </select>
          </div>
        )}
      </div>
      <div>
        {isEditable("informacionDeTecnico") && (
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="informacionDeTecnico">Información de Técnico</label>
            <textarea
              id="informacionDeTecnico"
              value={informacion_de_tecnico}
              onChange={(e) => setInformacionDeTecnico(e.target.value)}
              required
              disabled={!isEditable("informacionDeTecnico") || loading}
              className="w-full p-2 border border-gray-400 rounded"
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="descripcion">Descripción del Problema</label>
          <textarea
            id="descripcion"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            required
            disabled={!isEditable("descripcion") || loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          disabled={loading}
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          disabled={loading}
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
