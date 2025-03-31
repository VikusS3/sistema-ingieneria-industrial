import { ProgramaCardProps } from "@/src/app/types/Programa";
import { Pencil, Trash2 } from "lucide-react";

const ProgramaCard: React.FC<ProgramaCardProps> = ({
  programa,
  onProgramaChange,
  handleDelete,
}) => {
  return (
    <li
      key={programa.id_programa}
      className="p-4 bg-white shadow-lg rounded-lg mb-4 "
    >
      <article className="flex flex-col justify-center items-center text-center">
        <span className="text-sm text-gray-600 uppercase font-semibold">
          <strong>{programa.codigo}</strong>
        </span>
        <h3 className="text-xl font-bold mt-2">{programa.nombre}</h3>
        <p className="text-gray-700 mt-1">{programa.descripcion}</p>
        <div className="mt-2 flex justify-center space-x-3">
          <button
            className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center"
            onClick={() => onProgramaChange(programa.id_programa)} // Llama a la función para editar
          >
            <Pencil className="w-4 h-4 mr-1" />
            Editar
          </button>
          <button
            className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition duration-200 flex items-center"
            onClick={() => handleDelete(programa.id_programa)} // Llama a la función para eliminar
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Eliminar
          </button>
        </div>
      </article>
    </li>
  );
};

export default ProgramaCard;
