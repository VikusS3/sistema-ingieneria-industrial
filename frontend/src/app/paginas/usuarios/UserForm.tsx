"use client";
import { useUserForm } from "@/src/app/hooks/Usuarios/useUserForm";
import { ROLES } from "@/src/app/constants/roles";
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
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-6 p-2 bg-white shadow-md rounded-md"
    >
      <div className="col-span-2">
        <label className="block text-sm font-medium text-gray-700">
          Nombre
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            disabled={loading}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </label>
      </div>

      <div className="col-span-2">
        <label className="block text-sm font-medium text-gray-700">
          Apellido
          <input
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            required
            disabled={loading}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </label>
      </div>

      <div className="col-span-2">
        <label className="block text-sm font-medium text-gray-700">
          Email
          <input
            type="email"
            value={email}
            disabled={loading}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </label>
      </div>

      <div className="col-span-2">
        <label className="block text-sm font-medium text-gray-700">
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
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
          {dni && dni.length > 0 && dni.length < 8 && (
            <p className="text-red-500 text-sm mt-1">
              El DNI debe tener 8 dígitos
            </p>
          )}
        </label>
      </div>

      <div className="col-span-1">
        <label className="block text-sm font-medium text-gray-700">
          Rol
          <select
            value={rol}
            onChange={(e) => setRol(e.target.value)}
            disabled={loading}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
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
        <label className="block text-sm font-medium text-gray-700">
          Estado
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            required
            disabled={loading}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">Seleccione un estado</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </label>
      </div>

      <div className="col-span-2 flex gap-4 justify-end">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded-md shadow-sm hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>
        <button
          type="button"
          onClick={handleCancel}
          className="bg-red-500 text-white px-4 py-2 rounded-md shadow-sm hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Limpiar
        </button>
      </div>
    </form>
  );
}
