import { DelegadoTableProps } from "@/app/types";
import { Pencil, ShieldBan } from "lucide-react";

const DelegadoTable: React.FC<DelegadoTableProps> = ({
  delegados,
  onDelegadoChange,
  handleDelete,
  currentPage,
  handlePageChange,
  totalPages,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
        <thead className="bg-gray-300 text-gray-600 uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombre</th>
            <th className="py-3 px-6 text-left">DNI</th>
            <th className="py-3 px-6 text-left">Teléfono</th>
            <th className="py-3 px-6 text-left">Semestre</th>
            <th className="py-3 px-6 text-left">Email</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {delegados.map((delegado) => (
            <tr
              key={delegado.id_delegado}
              className={`border-b border-gray-200 transition duration-200 ${
                delegado.estado === "inactivo"
                  ? "bg-red-200 "
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <td className="py-3 px-6 text-left">{delegado.nombre}</td>
              <td className="py-3 px-6 text-left">{delegado.dni}</td>
              <td className="py-3 px-6 text-left">{delegado.telefono}</td>
              <td className="py-3 px-6 text-left">{delegado.semestre}</td>
              <td className="py-3 px-6 text-left">{delegado.email}</td>
              <td className="py-3 px-6 text-center">
                <div className="flex items-center justify-center space-x-3">
                  <button
                    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center"
                    onClick={() => onDelegadoChange(delegado.id_delegado)}
                  >
                    <Pencil className="w-4 h-4 mr-1" /> {/* Icono de lápiz */}
                    Editar
                  </button>
                  <button
                    className={`bg-red-500 text-white px-3 py-2 rounded-lg transition duration-200 flex items-center ${
                      delegado.estado === "activo"
                        ? "hover:bg-red-600"
                        : "opacity-50 cursor-not-allowed"
                    }`}
                    onClick={() => handleDelete(delegado.id_delegado)}
                  >
                    <ShieldBan className="w-4 h-4 mr-1" /> Inactivar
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
    </div>
  );
};

export default DelegadoTable;
