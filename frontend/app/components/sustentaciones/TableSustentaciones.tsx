import { SustentacionesTableProps } from "@/app/types";
import { Pencil, Trash2 } from "lucide-react";

export const TableSustentaciones: React.FC<SustentacionesTableProps> = ({
  sustentaciones,
  onSustentacionChange,
  handleDelete,
  handlePageChange,
  totalPages,
  currentPage,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Post Graduando</th>
            <th className="py-3 px-6 text-left">Grado a Obtener</th>
            <th className="py-3 px-6 text-left">Mención</th>
            <th className="py-3 px-6 text-left">Nombre tesis</th>
            <th className="py-3 px-6 text-left">Presidente</th>
            <th className="py-3 px-6 text-center">Examinador 1</th>
            <th className="py-3 px-6 text-center">Examinador 2</th>
            <th className="py-3 px-6 text-left">Asesor</th>
            <th className="py-3 px-6 text-left">Día</th>
            <th className="py-3 px-6 text-left">Hora</th>
            <th className="py-3 px-6 text-left">Lugar</th>
            <th className="py-3 px-6 text-left">Estado</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {sustentaciones.map((sustentacion) => (
            <tr
              key={sustentacion.id_sustentacion}
              className="border-b border-gray-200 hover:bg-gray-100 transition duration-200"
            >
              <td className="py-3 px-6 text-left">
                {sustentacion.nombre_sustentador}
              </td>
              <td className="py-3 px-6 text-left">
                {sustentacion.grado_sustentar}
              </td>
              <td className="py-3 px-6 text-left">{sustentacion.mencion}</td>
              <td className="py-3 px-6 text-left">
                {sustentacion.nombre_tesis}
              </td>
              <td className="py-3 px-6 text-left">
                {sustentacion.jurado_presidente.nombre}
              </td>
              <td className="py-3 px-6 text-left">
                {sustentacion.jurado_examinador_1.nombre}
              </td>
              <td className="py-3 px-6 text-left">
                {sustentacion.jurado_examinador_2.nombre}
              </td>
              <td className="py-3 px-6 text-left">
                {sustentacion.asesor.nombre}
              </td>
              <td className="py-3 px-6 text-left">
                {new Date(sustentacion.dia).toLocaleDateString()}
              </td>
              <td className="py-3 px-6 text-left">{sustentacion.hora}</td>
              <td className="py-3 px-6 text-left">{sustentacion.lugar}</td>
              <td className="py-3 px-6 text-left">{sustentacion.estado}</td>
              <td className="py-3 px-6 text-center">
                <div className="flex items-center justify-center space-x-3">
                  <button
                    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center"
                    onClick={() =>
                      onSustentacionChange(sustentacion.id_sustentacion)
                    }
                  >
                    <Pencil className="w-4 h-4 mr-1" /> {/* Icono de lápiz */}
                    Editar
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition duration-200 flex items-center"
                    onClick={() => handleDelete(sustentacion.id_sustentacion)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex justify-center space-x-2">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => handlePageChange(index + 1)}
            className={`px-3 py-2 rounded-md text-sm font-medium transition duration-200 ease-in-out 
            ${
              currentPage === index + 1
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-blue-500 hover:text-white"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <footer
        className="
      bg-gray-100 text-sm text-center p-2 mt-4 text-gray-600
      "
      >
        *Si escribes en el buscador y no visualizas la informacíon asegurate de
        ver cada página.
      </footer>
    </div>
  );
};
