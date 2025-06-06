import { AlumnoExtendido, Notas } from "@/src/app/types/Notas";

interface NotasTableProps {
  notas: AlumnoExtendido[];
  ediciones: Record<number, AlumnoExtendido>;
  handleInputChange: (
    cod_alumno: number,
    campo: keyof Notas,
    valor: string
  ) => void;
  handleGuardar: (alumno: AlumnoExtendido) => void;
}

export const NotasTable = ({
  notas,
  handleInputChange,
  handleGuardar,
  ediciones,
}: NotasTableProps) => {
  return (
    <table className="min-w-full divide-y divide-[#2a3c4d]">
      <thead className="bg-[#1d2e3d]">
        <tr>
          {[
            "Código",
            "Nombre",
            "Nota 1",
            "Nota 2",
            "Nota 3",
            "Promedio",
            "Promedio (letras)",
            "Acción",
          ].map((title, idx) => (
            <th
              key={idx}
              className={`px-6 py-3 ${
                idx > 1 && idx < 6
                  ? "text-center"
                  : idx === 7
                  ? "text-right"
                  : "text-left"
              } text-xs font-medium text-[#e0e0e0] uppercase tracking-wider`}
            >
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="bg-[#354656] divide-y divide-[#2a3c4d]">
        {notas.map((alumno) => {
          const editado = ediciones[alumno.cod_alumno] || alumno;
          return (
            <tr
              key={alumno.cod_alumno}
              className="hover:bg-[#405466] transition-colors"
            >
              <td className="px-6 py-4 hidden  whitespace-nowrap text-sm font-medium text-white">
                {alumno.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                {alumno.cod_alumno}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-[#e0e0e0]">
                {alumno.ape_paterno} {alumno.ape_materno}, {alumno.nom_alumno}
              </td>
              {["nota1", "nota2", "nota3"].map((campo) => (
                <td
                  className="px-6 py-4 whitespace-nowrap text-center"
                  key={campo}
                >
                  <input
                    type="number"
                    min={0}
                    max={20}
                    className={`w-16 bg-[#1d2e3d] border ${
                      Number(editado[campo as keyof Notas]) > 20 ||
                      Number(editado[campo as keyof Notas]) < 0
                        ? "border-red-500"
                        : "border-[#4a9d9c]"
                    } rounded-md px-3 py-1.5 text-white text-center focus:ring-2 focus:ring-[#4a9d9c] focus:border-[#0D6E6E] outline-none transition`}
                    value={
                      editado[campo as keyof Notas] === undefined ||
                      editado[campo as keyof Notas] === null
                        ? ""
                        : Number(editado[campo as keyof Notas])
                    }
                    onChange={(e) =>
                      handleInputChange(
                        Number(alumno.cod_alumno),
                        campo as keyof Notas,
                        e.target.value
                      )
                    }
                  />
                </td>
              ))}
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    !editado.promedio
                      ? "bg-gray-600 text-gray-300"
                      : editado.promedio >= 13
                      ? editado.promedio === 13
                        ? "bg-red-800 text-red-100"
                        : "bg-green-800 text-green-100"
                      : editado.promedio >= 13
                      ? "bg-yellow-700 text-yellow-100"
                      : "bg-red-800 text-red-100"
                  }`}
                >
                  {editado.promedio?.toFixed(2) ?? "-"}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-[#e0e0e0]">
                {editado.promedio_letras ?? "-"}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <button
                  aria-disabled={
                    editado.nota1 === undefined ||
                    editado.nota2 === undefined ||
                    editado.nota3 === undefined
                  }
                  title={
                    editado.nota1 === undefined ||
                    editado.nota2 === undefined ||
                    editado.nota3 === undefined
                      ? "Completa todas las notas para guardar"
                      : "Guardar calificaciones"
                  }
                  className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
                    editado.nota1 === undefined ||
                    editado.nota2 === undefined ||
                    editado.nota3 === undefined
                      ? "bg-gray-600 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#0D6E6E] to-[#4a9d9c] hover:from-[#0b5d5d] hover:to-[#3a8888]"
                  } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4a9d9c] transition-all`}
                  onClick={() => {
                    console.log("Alumno a guardar:", editado); // ✅ Verifica el id aquí
                    handleGuardar(editado);
                  }}
                  disabled={
                    editado.nota1 === undefined ||
                    editado.nota2 === undefined ||
                    editado.nota3 === undefined
                  }
                >
                  Guardar
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
