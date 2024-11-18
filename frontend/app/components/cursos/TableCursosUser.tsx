// CursosTable.tsx

import { CursosTableUserProps } from "@/app/types";

const CursosTableUser: React.FC<CursosTableUserProps> = ({
  cursos,
  currentPage,
  handlePageChange,
  totalPages,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombre</th>
            <th className="py-3 px-6 text-left">Ciclo</th>
            <th className="py-3 px-6 text-left">Sección</th>
            <th className="py-3 px-6 text-left">Creditaje</th>
            <th className="py-3 px-6 text-left">Programa</th>
            <th className="py-3 px-6 text-left">Delegado</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {cursos.map((curso) => (
            <tr
              key={curso.id_curso}
              className="border-b border-gray-300 hover:bg-gray-200 transition-colors duration-200"
            >
              <td className="py-3 px-6 text-left font-medium">
                {curso.nombre}
              </td>
              <td className="py-3 px-6 text-left">{curso.ciclo}</td>
              <td className="py-3 px-6 text-left">{curso.seccion}</td>
              <td className="py-3 px-6 text-left">{curso.creditaje}</td>
              <td className="py-3 px-6 text-left">
                {curso.programa?.nombre || "N/A"}
              </td>
              <td className="py-3 px-6 text-left">
                {curso.delegado?.nombre || "N/A"}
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
        *Si escribes en el buscador y no ves info asegurate de ver cada pagina
      </footer>
    </div>
  );
};

export default CursosTableUser;
