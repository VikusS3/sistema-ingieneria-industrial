"use client";
import { useState } from "react"; // Asegúrate de importar useState
import { useDocenteForm } from "@/app/hooks/Docentes/useDocentesForm";

interface DocenteFormProps {
  docenteId?: number; // Para distinguir entre crear y editar
  onDocenteChange: (id?: number) => void; // Prop para notificar al padre que se cambió el docente
}

export const DocenteForm: React.FC<DocenteFormProps> = ({
  docenteId,
  onDocenteChange,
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
    estado,
    handleCancel,
    handleSubmit,
    setNombre,
    setApellido,
    setBiografia,
    setDni,
    setGrado_academico,
    setTelefono,
    setCumpleanios,
    setEmail,
    setEstado,
  } = useDocenteForm(docenteId, onDocenteChange);

  // Estados para manejar errores
  const [dniError, setDniError] = useState<string>("");
  const [telefonoError, setTelefonoError] = useState<string>("");

  const validateDni = (value: string) => {
    const dniPattern = /^\d{8}$/; // Asegúrate de que el DNI tenga 8 dígitos
    return dniPattern.test(value);
  };

  const validateTelefono = (value: string) => {
    const phonePattern = /^\d{9}$/; // Asegúrate de que el teléfono tenga 9 dígitos
    return phonePattern.test(value);
  };

  const handleSubmitWithValidation = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    // Resetear errores
    setDniError("");
    setTelefonoError("");

    // Validar DNI
    if (!validateDni(dni)) {
      setDniError("El DNI debe tener exactamente 8 dígitos.");
      hasError = true;
    }

    // Validar teléfono
    if (!validateTelefono(telefono)) {
      setTelefonoError("El teléfono debe tener exactamente 9 dígitos.");
      hasError = true;
    }

    // Si hay errores, no se envía el formulario
    if (hasError) return;

    handleSubmit(e);
  };

  return (
    <form onSubmit={handleSubmitWithValidation} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="nombre">Nombre</label>
          <input
            type="text"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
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
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="dni">DNI</label>
          <input
            type="text"
            id="dni"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
            required
            maxLength={8}
            className="w-full p-2 border border-gray-400 rounded"
          />
          {dniError && <span className="text-red-500">{dniError}</span>}{" "}
          {/* Mensaje de error */}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="telefono">Teléfono</label>
          <input
            type="text"
            id="telefono"
            value={telefono}
            maxLength={9}
            onChange={(e) => setTelefono(e.target.value)}
            required
            className="w-full p-2 border border-gray-400 rounded"
          />
          {telefonoError && (
            <span className="text-red-500">{telefonoError}</span>
          )}{" "}
          {/* Mensaje de error */}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cumpleanios">Cumpleaños</label>
          <input
            type="date"
            id="cumpleanios"
            value={cumpleanios}
            onChange={(e) => setCumpleanios(e.target.value)}
            required
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="grado_academico">Grado Académico</label>
          <select
            id="grado-academico"
            value={grado_academico}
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
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-2 border border-gray-400 rounded"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="estado">Estado</label>
          <select
            id="estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            required
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="1">Activo</option>
            <option value="0">Inactivo</option>
          </select>
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="biografia">Biografía</label>
          <textarea
            id="biografia"
            value={biografia}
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
          Guardar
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
