"use client";
import { useUserForm } from "@/src/app/hooks/Usuarios/useUserForm";
import { ROLES } from "../../constants/roles";
interface UserFormProps {
  userId?: number;
  onUserChange: (id?: number) => void;
  onSubmitSuccess?: () => void;
}

export default function UserForm({
  userId,
  onUserChange,
  onSubmitSuccess,
}: UserFormProps) {
  const {
    nombre,
    apellido,
    email,
    dni,
    rol,
    estado,
    loading,
    setNombre,
    setApellido,
    setEmail,
    setDni,
    setRol,
    setEstado,
    handleCancel,
    handleSubmit,
  } = useUserForm(userId, onUserChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
      <div className="col-span-2">
        <label>
          Nombre
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </label>
      </div>

      <div className="col-span-2">
        <label>
          Apellido
          <input
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          />
        </label>
      </div>

      <div className="col-span-2">
        <label>
          Email
          <input
            type="email"
            value={email}
            disabled={loading}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-2 border border-gray-400 rounded"
          />
        </label>
      </div>

      <div className="col-span-2">
        <label>
          DNI
          <input
            type="text"
            value={dni}
            disabled={loading}
            onChange={(e) => {
              const dniValue = e.target.value;
              if (/^\d{0,8}$/.test(dniValue)) {
                setDni(dniValue);
              }
            }}
            required
            max={11}
            className="w-full p-2 border border-gray-400 rounded"
          />
          {dni && dni.length > 0 && dni.length < 8 && (
            <p className="text-red-500">El DNI debe tener 8 dígitos</p>
          )}{" "}
        </label>
      </div>

      <div className="col-span-1">
        <label>
          Rol
          <select
            value={rol}
            onChange={(e) => setRol(e.target.value)}
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
            required
          >
            <option value="">Seleccione un rol</option>
            {Object.entries(ROLES).map(([key, value]) => (
              <option key={key} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="col-span-1">
        <label>
          Estado
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            required
            disabled={loading}
            className="w-full p-2 border border-gray-400 rounded"
          >
            <option value="">Seleccione un estado</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </label>
      </div>

      <div className="col-span-2 flex gap-4">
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
          Limpiar
        </button>
      </div>
    </form>
  );
}
