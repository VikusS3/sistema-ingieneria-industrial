import { Pencil, ShieldBan } from "lucide-react";
import { DocenteTableProps } from "@/app/types";

export const TableDocentes: React.FC<DocenteTableProps> = ({
  docentes,
  onDocenteChange,
  handleDelete,
  currentPage,
  handlePageChange,
  totalPages,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombres</th>
            <th className="py-3 px-6 text-left">Apellidos</th>
            <th className="py-3 px-6 text-left">Dni</th>
            <th className="py-3 px-6 text-left">Email</th>
            <th className="py-3 px-6 text-center">Celular</th>
            <th className="py-3 px-6 text-left">Grado Académico</th>
            <th className="py-3 px-6 text-left">Cumpleaños</th>
            <th className="py-3 px-6 text-left">Tipo Contrato</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {docentes.map((docente) => (
            <tr
              key={docente.id_docente}
              className={`border-b border-gray-300 transition duration-200 ${
                !docente.estado ? "hover:bg-gray-200" : "bg-red-200 "
              }`}
            >
              <td className="py-3 px-6 text-left">{docente.nombre}</td>
              <td className="py-3 px-6 text-left">{docente.apellido}</td>
              <td className="py-3 px-6 text-left">{docente.dni}</td>
              <td className="py-3 px-6 text-left">{docente.email}</td>
              <td className="py-3 px-6 text-center">{docente.telefono}</td>

              <td className="py-3 px-6 text-left">
                {docente.grado_academico === "magister"
                  ? "Magíster"
                  : docente.grado_academico === "doctor"
                  ? "Doctor"
                  : "PhD"}
              </td>
              <td className="py-3 px-6 text-left">{docente.cumpleanios}</td>
              <td className="py-3 px-6 text-left">{docente.contrato}</td>
              <td className="py-3 px-6 text-center">
                <div className="flex items-center justify-center space-x-3">
                  <button
                    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center"
                    onClick={() => onDocenteChange(docente.id_docente)}
                  >
                    <Pencil className="w-4 h-4 mr-1" /> {/* Icono de lápiz */}
                    Editar
                  </button>
                  <button
                    className={`bg-red-500 text-white px-3 py-2 rounded-lg transition duration-200 flex items-center ${
                      !docente.estado
                        ? "hover:bg-red-600"
                        : "opacity-50 cursor-not-allowed"
                    }`}
                    onClick={() => handleDelete(docente.id_docente)}
                    disabled={Boolean(docente.estado)}
                  >
                    {/* Icono para inactivar a un docente */}
                    <ShieldBan className="w-4 h-4 mr-1" />
                    Inactivar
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
