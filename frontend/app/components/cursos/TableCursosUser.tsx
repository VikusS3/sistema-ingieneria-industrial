// CursosTable.tsx

import { CursosTableUserProps } from "@/app/types";

const CursosTableUser: React.FC<CursosTableUserProps> = ({ cursos }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-gray-300 text-gray-600 uppercase text-sm leading-normal">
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
    </div>
  );
};

export default CursosTableUser;
