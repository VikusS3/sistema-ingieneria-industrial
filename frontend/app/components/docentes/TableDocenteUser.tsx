import { DocenteTableUserProps } from "@/app/types";

export const TableDocentesUser: React.FC<DocenteTableUserProps> = ({
  docentes,
  currentPage,
  totalPages,
  handlePageChange,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombre</th>
            <th className="py-3 px-6 text-left">Apellido</th>
            <th className="py-3 px-6 text-left">Email</th>
            <th className="py-3 px-6 text-left">Dni</th>
            <th className="py-3 px-6 text-left">Grado Academico</th>
            <th className="py-3 px-6 text-left">Cumpleaños</th>
            <th className="py-3 px-6 text-center">Telefono</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {docentes.map((docente) => (
            <tr
              key={docente.id_docente}
              className="border-b border-gray-300 hover:bg-gray-200 transition duration-200"
            >
              <td className="py-3 px-6 text-left">{docente.nombre}</td>
              <td className="py-3 px-6 text-left">{docente.apellido}</td>
              <td className="py-3 px-6 text-left">{docente.email}</td>
              <td className="py-3 px-6 text-left">{docente.dni}</td>

              <td className="py-3 px-6 text-left">{docente.grado_academico}</td>
              <td className="py-3 px-6 text-left">{docente.cumpleanios}</td>
              <td className="py-3 px-6 text-center">{docente.telefono}</td>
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
