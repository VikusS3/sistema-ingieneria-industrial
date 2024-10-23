"use client";
import SkeletonCursos from "@/app/components/SkeletonCursos";
import { useCursos } from "@/app/hooks/Cursos/useCursos";

interface CursosListProps {
  shouldRefresh: boolean;
  onCursoChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function CursosList({
  shouldRefresh,
  onCursoChange,
  isModalOpen,
}: CursosListProps) {
  const { cursos, loading, handleDelete } = useCursos(
    shouldRefresh,
    onCursoChange
  );

  if (loading && !isModalOpen) {
    return <SkeletonCursos />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Cursos</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-6 text-left">Nombre</th>
              <th className="py-3 px-6 text-left">Ciclo</th>
              <th className="py-3 px-6 text-left">Sección</th>
              <th className="py-3 px-6 text-left">Creditaje</th>
              <th className="py-3 px-6 text-left">Programa</th>
              <th className="py-3 px-6 text-left">Delegado</th>
              <th className="py-3 px-6 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {cursos.map((curso) => (
              <tr
                key={curso.id_curso}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-3 px-6 text-left">{curso.nombre}</td>
                <td className="py-3 px-6 text-left">{curso.ciclo}</td>
                <td className="py-3 px-6 text-left">{curso.seccion}</td>
                <td className="py-3 px-6 text-left">{curso.creditaje}</td>
                <td className="py-3 px-6 text-left">
                  {curso.programa?.nombre || "N/A"}
                </td>{" "}
                {/* Mostrar nombre del programa */}
                <td className="py-3 px-6 text-left">
                  {curso.delegado?.nombre || "N/A"}
                </td>{" "}
                {/* Mostrar nombre del delegado */}
                <td className="py-3 px-6 text-center">
                  <div className="flex items-center justify-center space-x-4">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      onClick={() => onCursoChange(curso.id_curso)}
                    >
                      Editar
                    </button>
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      onClick={() => handleDelete(curso.id_curso)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
