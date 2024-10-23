"use client";
import { useUserForm } from "@/app/hooks/Usuarios/useUserForm";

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
    setNombre,
    setApellido,
    setEmail,
    setDni,
    setRol,
    setEstado,
    handleSubmit,
  } = useUserForm(userId, onUserChange, onSubmitSuccess);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label>
        Nombre
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        Apellido
        <input
          type="text"
          value={apellido}
          onChange={(e) => setApellido(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        DNI
        <input
          type="text"
          value={dni}
          onChange={(e) => setDni(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        Rol
        <input
          type="text"
          value={rol}
          onChange={(e) => setRol(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <label>
        Estado
        <input
          type="text"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          required
          className="w-full p-2 border border-gray-400 rounded"
        />
      </label>

      <div className="flex gap-4">
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Guardar
        </button>
      </div>
    </form>
  );
}
