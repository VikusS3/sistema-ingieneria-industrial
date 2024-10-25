"use client";
import SkeletonHorario from "@/app/components/skeletons/SkeletonHorario";
import { useHorarios } from "@/app/hooks/Horario/useHorario";

interface HorarioListProps {
  shouldRefresh: boolean;
  onHorarioChange: (id?: number) => void;
  isModalOpen?: boolean;
}

export default function HorarioList({
  shouldRefresh,
  onHorarioChange,
  isModalOpen,
}: HorarioListProps) {
  const { handleDelete, loading, horarios } = useHorarios(
    shouldRefresh,
    onHorarioChange
  );

  if (loading && !isModalOpen) {
    return <SkeletonHorario />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Horarios</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
            <tr>
              <th className="py-3 px-6 text-left">Hora Inicio</th>
              <th className="py-3 px-6 text-left">Hora Fin</th>
              <th className="py-3 px-6 text-left">Dia</th>
              <th className="py-3 px-6 text-left">Aula</th>
              <th className="py-3 px-6 text-left">Curso</th>
              <th className="py-3 px-6 text-left">Docente</th>
              <th className="py-3 px-6 text-left">Semestre</th>
              <th className="py-3 px-6 text-left">Estado</th>
              <th className="py-3 px-6 text-left">Modalidad</th>
              <th className="py-3 px-6 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {horarios.map((horario) => (
              <tr
                key={horario.id_horario}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-3 px-6 text-left">{horario.hora_inicio}</td>
                <td className="py-3 px-6 text-left">{horario.hora_fin}</td>
                <td className="py-3 px-6 text-left">{horario.dia}</td>
                <td className="py-3 px-6 text-left">
                  {horario.aula.nombre || "N/A"}
                </td>
                <td className="py-3 px-6 text-left">
                  {horario.curso.nombre || "N/A"}
                </td>
                <td className="py-3 px-6 text-left">
                  {horario.docente.nombre || "N/A"}
                </td>
                <td className="py-3 px-6 text-left">
                  {horario.semestre.nombre || "N/A"}
                </td>
                <td className="py-3 px-6 text-left">{horario.estado}</td>
                <td className="py-3 px-6 text-left">{horario.modalidad}</td>

                <td className="py-3 px-6 text-center">
                  <div className="flex items-center justify-center space-x-4">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                      onClick={() => onHorarioChange(horario.id_horario)} // Llama a la función para editar
                    >
                      Editar
                    </button>
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                      onClick={() => handleDelete(horario.id_horario)} // Llama a la función para eliminar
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
