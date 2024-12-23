"use client";

import { useDocenteForm } from "@/src/app/hooks/Docentes/useDocentesForm";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
interface DocenteFormProps {
  docenteId?: number; // Para distinguir entre crear y editar
  onDocenteChange: (id?: number) => void; // Prop para notificar al padre que se cambió el docente
  onSubmitSuccess?: () => void; // Prop para notificar al padre que se guardó el docente
}

export const DocenteForm: React.FC<DocenteFormProps> = ({
  docenteId,
  onDocenteChange,
  onSubmitSuccess,
}) => {
  const {
    nombre,
    apellido,
    biografia,
    dni,
    grado_academico,
    telefono,
    cumpleanios,
    email,
    contrato,
    estado,
    handleCancel,
    handleSubmit,
    setNombre,
    setApellido,
    setBiografia,
    loading,
    setDni,
    setGrado_academico,
    setTelefono,
    setCumpleanios,
    setEmail,
    setContrato,
    setEstado,
  } = useDocenteForm(docenteId, onDocenteChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="nombre">Nombre</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="apellidos">Apellidos</label>
          <input
            type="text"
            id="apellidos"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="dni">DNI</label>
          <input
            type="text"
            id="dni"
            value={dni}
            disabled={loading}
            onChange={(e) => {
              const dniValue = e.target.value;
              // Validar que solo acepte números y que el máximo sean 8 dígitos
              if (/^\d{0,8}$/.test(dniValue)) {
                setDni(dniValue);
              }
            }}
            required
            maxLength={8}
            className="w-full p-2 border border-gray-400 rounded"
          />
          {dni.length > 0 && dni.length < 8 && (
            <p className="text-red-500">El DNI debe tener 8 dígitos</p>
          )}{" "}
          {/* Mensaje de error */}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="telefono">Teléfono</label>
          <input
            type="text"
            id="telefono"
            value={telefono}
            disabled={loading}
            maxLength={9}
            onChange={(e) => {
              const telefonoValue = e.target.value;
              // Validar que solo acepte números y que el máximo sean 9 dígitos
              if (/^\d{0,9}$/.test(telefonoValue)) {
                setTelefono(telefonoValue);
              }
            }}
            required
            className="w-full p-2 border border-gray-400 rounded"
          />
          {telefono.length > 0 && telefono.length < 9 && (
            <p className="text-red-500">El teléfono debe tener 9 dígitos</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cumpleanios">Cumpleaños</label>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                value={cumpleanios ? dayjs(cumpleanios, "YYYY-MM-DD") : null}
                onChange={(newValue) =>
                  setCumpleanios(newValue ? newValue.format("YYYY-MM-DD") : "")
                }
                disabled={loading}
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="grado_academico">Grado Académico</label>
          <select
            id="grado-academico"
            value={grado_academico}
            required
            disabled={loading}
            onChange={(e) => setGrado_academico(e.target.value)}
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="" disabled>
              Selecciona un grado académico
            </option>
            <option value="magister">Magíster</option>
            <option value="doctor">Doctor</option>
            <option value="PhD">PhD</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            disabled={loading}
            onChange={(e) => setEmail(e.target.value)}
            required
            pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contrato">Tipo Contrato</label>
          <select
            id="contrato"
            required
            value={contrato}
            disabled={loading}
            onChange={(e) => setContrato(e.target.value)}
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="" disabled>
              Selecciona un tipo de contrato
            </option>
            <option value="Contratado">Contratado</option>
            <option value="Planta">Planta</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="estado">Estado</label>
          <select
            id="estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="" disabled>
              Selecciona un estado
            </option>
            <option value="0">Activo</option>
            <option value="1">Inactivo</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="biografia">Biografía</label>
          <textarea
            id="biografia"
            value={biografia}
            disabled={loading}
            onChange={(e) => setBiografia(e.target.value)}
            required
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
      </div>
      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
};
