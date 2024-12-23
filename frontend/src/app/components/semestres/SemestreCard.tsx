// SemestreCard.tsx

import { SemestreCardProps } from "@/src/app/types";
import { Pencil, Trash2 } from "lucide-react";

const SemestreCard: React.FC<SemestreCardProps> = ({
  semestre,
  onSemestreChange,
  handleDelete,
}) => {
  return (
    <li
      key={semestre.id_semestre}
      className={`${
        semestre.estado === "inactivo" ? "bg-gray-200" : "bg-white"
      } 
      rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300`}
    >
      <article className="flex flex-col justify-between h-full p-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">
            {semestre.nombre}
          </h3>
          <p className="text-gray-700">
            <strong>Fecha de Inicio:</strong> {semestre.fecha_inicio}
          </p>
          <p className="text-gray-700">
            <strong>Fecha de Fin:</strong>{" "}
            {semestre.fecha_fin ? semestre.fecha_fin : "No definida"}
          </p>
        </div>
        <div className="mt-4 flex justify-between gap-2">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-200 flex items-center gap-1"
            onClick={() => onSemestreChange(semestre.id_semestre)} // Llama a la función para editar
          >
            <Pencil className="w-5 h-5" /> {/* Icono de lápiz */}
            Editar
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition duration-200 flex items-center gap-1"
            onClick={() => handleDelete(semestre.id_semestre)} // Llama a la función para eliminar
          >
            <Trash2 className="w-5 h-5" /> {/* Icono de papelera */}
            Eliminar
          </button>
        </div>
      </article>
    </li>
  );
};

export default SemestreCard;
