"use client";
import { useUsuarios } from "@/app/hooks/Usuarios/useUser";

interface UserListProps {
  shouldRefresh: boolean;
  onUserChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function UserList({
  shouldRefresh,
  onUserChange,
  isModalOpen,
}: UserListProps) {
  const { handleDelete, loading, usuarios } = useUsuarios(
    shouldRefresh,
    onUserChange
  );

  if (loading && !isModalOpen) {
    return <p>Cargando usuarios...</p>;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Usuarios</h2>

      <ul className="flex flex-row gap-10 justify-center items-center">
        {usuarios.map((usuario) => (
          <li
            key={usuario.id_usuario}
            className="p-4 bg-white shadow-xl rounded mb-2"
          >
            <article className="flex flex-col justify-center items-center ">
              <span>
                <strong> {usuario.nombre}</strong>
              </span>
              <h3 className="text-lg font-bold">{usuario.nombre}</h3>
              <p>{usuario.dni}</p>
              <div className="mt-2 flex ">
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 mr-2"
                  onClick={() => onUserChange(usuario.id_usuario)} // Llama a la función para editar
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => handleDelete(usuario.id_usuario)} // Llama a la función para eliminar
                >
                  Eliminar
                </button>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
