import { HorarioTableUserProps } from "@/app/types";

export const TableHorarioUser: React.FC<HorarioTableUserProps> = ({
  horarios,
  currentPage,
  totalPages,
  handlePageChange,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-purple-900 text-white uppercase text-sm leading-normal">
          <tr>
            <th className="py-3 px-6 text-left">Hora Inicio</th>
            <th className="py-3 px-6 text-left">Hora Fin</th>
            <th className="py-3 px-6 text-left">Dia</th>
            <th className="py-3 px-6 text-left">Aula</th>
            <th className="py-3 px-6 text-left">Curso</th>
            <th className="py-3 px-6 text-left">Docente</th>
            <th className="py-3 px-6 text-left">Semestre</th>
            <th className="py-3 px-6 text-left">Estado</th>
            <th className="py-3 px-6 text-left">Modalidad</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {horarios.map((horario) => (
            <tr
              key={horario.id_horario}
              className="border-b border-gray-300 hover:bg-gray-200 transition duration-200"
            >
              <td className="py-3 px-6 text-left">{horario.hora_inicio}</td>
              <td className="py-3 px-6 text-left">{horario.hora_fin}</td>
              <td className="py-3 px-6 text-left">{horario.dia}</td>
              <td className="py-3 px-6 text-left">{horario.aula.nombre}</td>
              <td className="py-3 px-6 text-left">{horario.curso.nombre}</td>
              <td className="py-3 px-6 text-left">{horario.docente.nombre}</td>
              <td className="py-3 px-6 text-left">{horario.semestre.nombre}</td>
              <td className="py-3 px-6 text-left">{horario.estado}</td>
              <td className="py-3 px-6 text-left">{horario.modalidad}</td>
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
