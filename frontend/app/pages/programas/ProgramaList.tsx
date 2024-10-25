import SkeletonProgramaList from "@/app/components/skeletons/SkeletonProgramaList";
import { useProgramas } from "@/app/hooks/Programas/useProgramas";

interface ProgramaListProps {
  shouldRefresh: boolean;
  onProgramaChange: (id?: number) => void;
  isModalOpen: boolean;
}

export default function ProgramaList({
  shouldRefresh,
  onProgramaChange,
  isModalOpen,
}: ProgramaListProps) {
  const { handleDelete, loading, programas } = useProgramas(
    shouldRefresh,
    onProgramaChange
  );

  if (loading && !isModalOpen) {
    return <SkeletonProgramaList />;
  }
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Lista de Aulas</h2>

      <ul className="flex flex-row gap-10 justify-center items-center">
        {programas.map((programa) => (
          <li
            key={programa.id_programa}
            className="p-4 bg-white shadow-xl rounded mb-2"
          >
            <article className="flex flex-col justify-center items-center ">
              <span>
                <strong> {programa.codigo}</strong>
              </span>
              <h3 className="text-lg font-bold">{programa.nombre}</h3>
              <p>{programa.descripcion}</p>
              <div className="mt-2 flex ">
                <button
                  className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600 mr-2"
                  onClick={() => onProgramaChange(programa.id_programa)} // Llama a la función para editar
                >
                  Editar
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => handleDelete(programa.id_programa)} // Llama a la función para eliminar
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
