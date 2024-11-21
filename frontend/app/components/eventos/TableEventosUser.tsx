import { EventosTableUserProps } from "@/app/types";

export const TableEventosUser: React.FC<EventosTableUserProps> = ({
  eventos,
  currentPage,
  totalPages,
  handlePageChange,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Tipo</th>
            <th className="py-3 px-6 text-left">Nombre</th>
            <th className="py-3 px-6 text-left">Fecha</th>
            <th className="py-3 px-6 text-left">Hora</th>
            <th className="py-3 px-6 text-left">Lugar</th>
            <th className="py-3 px-6 text-left">Descripcion</th>
            <th className="py-3 px-6 text-left">Ponentes</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {eventos.map((evento) => (
            <tr
              key={evento.id_evento}
              className={`border-b border-gray-300 transition duration-200 ${
                evento.estado === "Activo" ? "hover:bg-gray-200" : "bg-red-200 "
              }`}
            >
              <td className="py-3 px-6 text-left">{evento.tipo}</td>
              <td className="py-3 px-6 text-left">{evento.nombre}</td>
              <td className="py-3 px-6 text-left">
                {new Date(evento.dia).toLocaleDateString()}
              </td>
              <td className="py-3 px-6 text-left">{evento.hora}</td>
              <td className="py-3 px-6 text-left">{evento.lugar}</td>
              <td className="py-3 px-6 text-left">{evento.detalles}</td>
              <td className="py-3 px-6 text-left">{evento.ponentes}</td>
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
        Los eventos marcados en rojo ya han finalizado
      </footer>
    </div>
  );
};
