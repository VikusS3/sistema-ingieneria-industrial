"use client";

import SkeletonSemestre from "@/app/components/SkeletonSemestre";
import { useSemestre } from "@/app/hooks/Semestre/useSemestre";

interface SemestreListProps {
  shouldRefresh: boolean;
  onSemestreChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function SemestreList({
  shouldRefresh,
  onSemestreChange,
  isModalOpen,
}: SemestreListProps) {
  const { semestres, loading, handleDelete } = useSemestre(
    shouldRefresh,
    onSemestreChange
  );

  if (loading && !isModalOpen) {
    return <SkeletonSemestre />;
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Lista de Semestres
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {semestres.map((semestre) => (
          <li
            key={semestre.id_semestre}
            className="bg-white shadow-md rounded-lg p-6 "
          >
            <article className="flex flex-col justify-between h-full">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {semestre.nombre}
                </h3>
                <p className="text-gray-700">
                  Fecha de Inicio: {semestre.fecha_inicio}
                </p>
                <p className="text-gray-700">
                  Fecha de Fin:{" "}
                  {semestre.fecha_fin ? semestre.fecha_fin : "No definida"}
                </p>
              </div>
              <div className="mt-4 flex justify-between">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                  onClick={() => onSemestreChange(semestre.id_semestre)} // Llama a la función para editar
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                  onClick={() => handleDelete(semestre.id_semestre)} // Llama a la función para eliminar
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
