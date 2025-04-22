// SemestreCard.tsx
import { SemestreCardProps } from "@/src/app/types/Semestre";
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
        semestre.estado === "inactivo"
          ? "bg-gray-100 border border-gray-300"
          : "bg-white border border-blue-100"
      } rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300`}
    >
      <article className="flex flex-col justify-between h-full p-4 ">
        <div className="space-y-3">
          <h3 className="text-2xl font-bold text-gray-800">
            {semestre.nombre}
          </h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>
              <span className="font-semibold text-gray-700">
                Fecha de Inicio:
              </span>{" "}
              {semestre.fecha_inicio}
            </p>
            <p>
              <span className="font-semibold text-gray-700">Fecha de Fin:</span>{" "}
              {semestre.fecha_fin ? semestre.fecha_fin : "No definida"}
            </p>
            <p>
              <span className="font-semibold text-gray-700">Estado:</span>{" "}
              {semestre.estado === "activo" ? (
                <span className="text-green-600 font-semibold">Activo</span>
              ) : (
                <span className="text-gray-500 font-semibold">Inactivo</span>
              )}
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3 items-center">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow transition"
            onClick={() => onSemestreChange(semestre.id_semestre)}
          >
            <Pencil className="w-4 h-4" />
            Editar
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 shadow transition"
            onClick={() => handleDelete(semestre.id_semestre)}
          >
            <Trash2 className="w-4 h-4" />
            Eliminar
          </button>
        </div>
      </article>
    </li>
  );
};

export default SemestreCard;
