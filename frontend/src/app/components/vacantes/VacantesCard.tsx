import { VacantesCardProps } from "../../types/Vacantes";
import { Pencil, Trash2 } from "lucide-react";

const VacantesCard: React.FC<VacantesCardProps> = ({
  vacante,
  onVacanteChange,
  handleDelete,
}) => {
  return (
    <li
      key={vacante.id}
      className="p-6 bg-white shadow-xl rounded-2xl mb-4 transition hover:shadow-2xl border border-gray-200"
    >
      <article className="flex flex-col justify-center items-center text-center space-y-3">
        <span className="text-sm text-gray-600 uppercase font-semibold tracking-wide">
          <strong>{vacante.programa}</strong>
        </span>

        <h3 className="text-xl font-bold text-gray-900">
          Vacantes:{" "}
          <span className="text-blue-600">{vacante.vacantes_disponibles}</span>
        </h3>

        <div className="mt-3 flex justify-center gap-4">
          {/* Botón Editar */}
          <button
            className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-600 active:scale-95 transition"
            onClick={() => onVacanteChange(vacante.id)}
          >
            <Pencil className="w-5 h-5" />
            Editar
          </button>

          {/* Botón Eliminar */}
          <button
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 active:scale-95 transition"
            onClick={() => handleDelete(vacante.id)}
          >
            <Trash2 className="w-5 h-5" />
            Eliminar
          </button>
        </div>
      </article>
    </li>
  );
};

export default VacantesCard;
