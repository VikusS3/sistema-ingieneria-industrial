import { DelegadoTableUserProps } from "@/app/types";

const DelegadoTableUser: React.FC<DelegadoTableUserProps> = ({
  delegados,
  currentPage,
  handlePageChange,
  totalPages,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-gray-300 text-gray-600 uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombre</th>
            <th className="py-3 px-6 text-left">DNI</th>
            <th className="py-3 px-6 text-left">Teléfono</th>
            <th className="py-3 px-6 text-left">Semestre</th>
            <th className="py-3 px-6 text-left">Email</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {delegados.map((delegado) => (
            <tr
              key={delegado.id_delegado}
              className="border-b border-gray-300 hover:bg-gray-200 transition duration-200"
            >
              <td className="py-3 px-6 text-left">{delegado.nombre}</td>
              <td className="py-3 px-6 text-left">{delegado.dni}</td>
              <td className="py-3 px-6 text-left">{delegado.telefono}</td>
              <td className="py-3 px-6 text-left">{delegado.semestre}</td>
              <td className="py-3 px-6 text-left">{delegado.email}</td>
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

export default DelegadoTableUser;
