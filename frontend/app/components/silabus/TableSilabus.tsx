import { SilabusTableProps } from "@/app/types";
import { Pencil, Trash2 } from "lucide-react";

export const TableSilabus: React.FC<SilabusTableProps> = ({
  silabus,
  onSilabusChange,
  handleDelete,
  totalPages,
  handlePageChange,
  currentPage,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Programa</th>
            <th className="py-3 px-6 text-left">Ciclo</th>
            <th className="py-3 px-6 text-left">Curso</th>
            <th className="py-3 px-6 text-left">Docente</th>
            <th className="py-3 px-6 text-left">Semestre</th>
            <th className="py-3 px-6 text-left">Entregado</th>
            <th className="py-3 px-6 text-left">PDF</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {silabus.map((silabu) => (
            <tr
              key={silabu.id_silabus}
              className="border-b border-gray-200 hover:bg-gray-100 transition duration-200"
            >
              <td className="py-3 px-6 text-left">{silabu.programa.nombre}</td>
              <td className="py-3 px-6 text-left">{silabu.curso.ciclo}</td>
              <td className="py-3 px-6 text-left">{silabu.curso.nombre}</td>
              <td className="py-3 px-6 text-left">
                {silabu.docente.nombre} {silabu.docente.apellido}
              </td>
              <td className="py-3 px-6 text-left">{silabu.semestre.nombre}</td>

              <td className="py-3 px-6 text-left">
                {silabu.entregado ? "Si" : "No"}
              </td>
              {silabu.pdf_url && (
                <td className="py-3 px-6 text-left">
                  <a
                    href={silabu.pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Ver PDF
                  </a>
                </td>
              )}
              <td className="py-3 px-6 text-center">
                <div className="flex items-center justify-center space-x-3">
                  <button
                    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center"
                    onClick={() => onSilabusChange(silabu.id_silabus)}
                  >
                    <Pencil className="w-4 h-4 mr-1" /> {/* Icono de lápiz */}
                    Editar
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition duration-200 flex items-center"
                    onClick={() => handleDelete(silabu.id_silabus)}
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

      <footer className="mt-4 text-sm text-gray-600 text-center">
        Si se quiere actualizar el silabus una vez que este como{" "}
        <span className="font-bold">ENTREGADO "NO"</span> , se debe crear un
        nuevo silabus y eliminar el anterior.
      </footer>
    </div>
  );
};
