import { SilabusTableUserProps } from "@/app/types";

export const TableSilabusUser: React.FC<SilabusTableUserProps> = ({
  silabus,

  totalPages,
  handlePageChange,
  currentPage,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Curso</th>
            <th className="py-3 px-6 text-left">Docente</th>
            <th className="py-3 px-6 text-left">Semestre</th>
            <th className="py-3 px-6 text-left">Programa</th>
            <th className="py-3 px-6 text-left">Entregado</th>
            <th className="py-3 px-6 text-left">PDF</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {silabus.map((silabu) => (
            <tr
              key={silabu.id_silabus}
              className="border-b border-gray-200 hover:bg-gray-100 transition duration-200"
            >
              <td className="py-3 px-6 text-left">{silabu.curso.nombre}</td>
              <td className="py-3 px-6 text-left">{silabu.docente.nombre}</td>
              <td className="py-3 px-6 text-left">{silabu.semestre.nombre}</td>
              <td className="py-3 px-6 text-left">{silabu.programa.nombre}</td>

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
    </div>
  );
};
