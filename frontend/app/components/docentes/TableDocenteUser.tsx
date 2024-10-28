import { Pencil, Trash2 } from "lucide-react";
import { DocenteTableProps, DocenteTableUserProps } from "@/app/types";

export const TableDocentesUser: React.FC<DocenteTableUserProps> = ({
  docentes,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
        <thead className="bg-gray-300 text-gray-600 uppercase text-sm leading-normal">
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
    </div>
  );
};
