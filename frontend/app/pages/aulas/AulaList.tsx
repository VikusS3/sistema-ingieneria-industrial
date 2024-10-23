// frontend/app/components/AulaList.tsx
"use client";
import SkeletonAulaList from "@/app/components/SkeletonAulaList";
import { useAulas } from "@/app/hooks/Aulas/useAulas";

interface AulaListProps {
  shouldRefresh: boolean;
  onAulaChange: (id?: number) => void;
  isModalOpen: boolean; // Nuevo prop para saber si el modal está abierto
}

export default function AulaList({
  shouldRefresh,
  onAulaChange,
  isModalOpen, // Recibimos el nuevo prop
}: AulaListProps) {
  const { aulas, loading, handleDelete } = useAulas(
    shouldRefresh,
    onAulaChange
  );

  // Evitamos mostrar el loading si el modal está abierto
  if (loading && !isModalOpen) {
    return <SkeletonAulaList />;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Aulas</h2>
      <ul className="flex flex-row gap-10 justify-center items-center">
        {aulas.map((aula) => (
          <li
            key={aula.id_aula}
            className="p-4 bg-white shadow-xl rounded mb-2 "
          >
            <article className="flex flex-col justify-center items-center ">
              <h3 className="text-lg font-bold">{aula.nombre}</h3>
              <p>{aula.capacidad}</p>
              <div className="mt-2 flex ">
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 mr-2"
                  onClick={() => onAulaChange(aula.id_aula)} // Llama a la función para editar y abre el modal
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => handleDelete(aula.id_aula)} // Llama a la función para eliminar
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
