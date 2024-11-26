import { MesaDeAyudaTableUserProps } from "@/app/types";

export const TableMesaAyudaUser: React.FC<MesaDeAyudaTableUserProps> = ({
  mesaDeAyuda,
  currentPage,
  totalPages,
  handlePageChange,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombres Y Apellidos</th>
            <th className="py-3 px-6 text-left">Correo</th>
            <th className="py-3 px-6 text-left">Celular</th>
            <th className="py-3 px-6 text-left">Tema</th>
            <th className="py-3 px-6 text-center">Prioridad</th>
            <th className="py-3 px-6 text-center">Hora Registro</th>
            <th className="py-3 px-6 text-center">Atendido Por</th>
            <th className="py-3 px-6 text-center">Hora de Atencion</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {mesaDeAyuda.map((mesaAyuda) => (
            <tr
              key={mesaAyuda.id_mesa_de_ayuda}
              className={`border-b border-gray-300 transition duration-200  ${
                mesaAyuda.estado === "abierto" ? "bg-green-100" : "bg-gray-100"
              }`}
            >
              <td className="py-3 px-6 text-left">
                {mesaAyuda.nombres_apellidos}
              </td>
              <td className="py-3 px-6 text-left">{mesaAyuda.correo}</td>
              <td className="py-3 px-6 text-left">
                {mesaAyuda.numero_celular}
              </td>
              <td className="py-3 px-6 text-left">{mesaAyuda.tema}</td>
              <td className="py-3 px-6 text-center">{mesaAyuda.prioridad}</td>
              <td className="py-3 px-6 text-center">
                {new Date(mesaAyuda.fecha_hora_registro).toLocaleString()}
              </td>
              <td className="py-3 px-6 text-center">
                {mesaAyuda.atendido_por || "No registrado"}
              </td>
              <td className="py-3 px-6 text-center">
                {mesaAyuda.fecha_hora_atencion
                  ? new Date(mesaAyuda.fecha_hora_atencion).toLocaleString()
                  : "No registrado"}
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
        <span className="inline-block bg-green-500 text-white px-2 py-1 rounded-full">
          Nuevas Solicitudes
        </span>
      </footer>
    </div>
  );
};
