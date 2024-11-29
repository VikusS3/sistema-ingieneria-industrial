import { Download, Pencil, Trash2 } from "lucide-react";
import { MesaDeAyudaTableProps } from "@/app/types";

export const TableMesaAyuda: React.FC<MesaDeAyudaTableProps> = ({
  mesaDeAyuda,
  onMesaDeAyudaChange,
  handleDelete,
  currentPage,
  handlePageChange,
  totalPages,
  handleDownloadFichaTecnica,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Nombres Y Apellidos</th>
            <th className="py-3 px-6 text-left">Correo</th>
            <th className="py-3 px-6 text-left">Celular</th>
            {/* <th className="py-3 px-6 text-left">Codigo</th> */}
            {/* <th className="py-3 px-6 text-left">Tipo Usuario</th> */}
            <th className="py-3 px-6 text-left">Tema</th>
            <th className="py-3 px-6 text-center">Prioridad</th>
            <th className="py-3 px-6 text-center">Hora Registro</th>
            <th className="py-3 px-6 text-center">Atendido Por</th>
            <th className="py-3 px-6 text-center">Hora de Atencion</th>
            <th className="py-3 px-6 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {mesaDeAyuda.map((mesaAyuda) => (
            <tr
              key={mesaAyuda.id_mesa_de_ayuda}
              className={`border-b border-gray-300 transition duration-200  ${
                mesaAyuda.estado === "abierto" ? "bg-green-100" : "bg-red-100"
              }`}
            >
              <td className="py-3 px-6 text-left">
                {mesaAyuda.nombres_apellidos}
              </td>
              <td className="py-3 px-6 text-left">{mesaAyuda.correo}</td>
              <td className="py-3 px-6 text-left">
                {mesaAyuda.numero_celular}
              </td>
              {/* <td className="py-3 px-6 text-left">{mesaAyuda.codigo}</td> */}
              {/* <td className="py-3 px-6 text-left">{mesaAyuda.tipo_usuario}</td> */}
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
              <td className="py-3 px-6 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <button
                    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition duration-200 flex items-center"
                    onClick={() =>
                      onMesaDeAyudaChange(mesaAyuda.id_mesa_de_ayuda)
                    }
                  >
                    <Pencil className="w-4 h-4 mr-1" /> {/* Icono de lápiz */}
                    Editar
                  </button>
                  <button
                    className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition duration-200 flex items-center"
                    onClick={() => handleDelete(mesaAyuda.id_mesa_de_ayuda)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" /> {/* Icono de basura */}
                    Eliminar
                  </button>
                  {mesaAyuda.estado === "cerrado" && (
                    //! se cambio la propiedad de id_mesa_de_ayuda por nombres_apellidos
                    <button
                      className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600 transition duration-200 flex items-center"
                      onClick={() =>
                        handleDownloadFichaTecnica(mesaAyuda.nombres_apellidos)
                      }
                    >
                      <Download className="w-4 h-4 mr-1" />{" "}
                      {/* Icono de descarga */}
                      F.técnica
                    </button>
                  )}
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

      <footer className="bg-gray-100 text-sm text-center p-2 mt-4 text-gray-600">
        <div className="flex justify-center space-x-4 mb-2">
          <span className="bg-green-500 text-white px-3 py-1 rounded-full">
            Nuevas Solicitudes
          </span>
          <span className="bg-red-500 text-white px-3 py-1 rounded-full">
            Solicitudes Cerradas
          </span>
        </div>
        *Si buscas un registros asegurate de verificar cada pagina
      </footer>
    </div>
  );
};
