// AulaCard.tsx

import { AulaCardProps } from "@/src/app/types/Aula";
import { Pencil, Trash2 } from "lucide-react";

const AulaCard: React.FC<AulaCardProps> = ({
  aula,
  onAulaChange,
  handleDelete,
}) => {
  return (
    <li
      key={aula.id_aula}
      className="bg-white border border-blue-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      <article className="flex flex-col justify-between h-full">
        <div className="space-y-3 text-center">
          <h3 className="text-2xl font-bold text-gray-800">{aula.nombre}</h3>
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-700">Capacidad:</span>{" "}
            {aula.capacidad} personas
          </p>
        </div>
        <div className="mt-6 flex justify-center gap-3">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow transition"
            onClick={() => onAulaChange(aula.id_aula)}
          >
            <Pencil className="w-4 h-4" />
            Editar
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 shadow transition"
            onClick={() => handleDelete(aula.id_aula)}
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
        </div>
      </article>
    </li>
  );
};

export default AulaCard;
