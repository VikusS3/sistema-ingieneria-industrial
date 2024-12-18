// AulaCard.tsx

import { AulaCardProps } from "@/src/app/types";
import { Pencil, Trash2 } from "lucide-react";

const AulaCard: React.FC<AulaCardProps> = ({
  aula,
  onAulaChange,
  handleDelete,
}) => {
  return (
    <li
      key={aula.id_aula}
      className="bg-white shadow-xl rounded-lg p-6 mb-4 transition-all duration-300 hover:shadow-2xl"
    >
      <article className="flex flex-col justify-center items-center">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{aula.nombre}</h3>
        <p className="text-gray-600">
          <strong>Capacidad:</strong> {aula.capacidad}
        </p>
        <div className="mt-4 flex space-x-2">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center gap-1"
            onClick={() => onAulaChange(aula.id_aula)} // Llama a la función para editar
          >
            <Pencil className="w-5 h-5" /> {/* Icono de lápiz */}
            Editar
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-200 flex items-center gap-1"
            onClick={() => handleDelete(aula.id_aula)} // Llama a la función para eliminar
          >
            <Trash2 className="w-5 h-5" /> {/* Icono de papelera */}
            Eliminar
          </button>
        </div>
      </article>
    </li>
  );
};

export default AulaCard;
