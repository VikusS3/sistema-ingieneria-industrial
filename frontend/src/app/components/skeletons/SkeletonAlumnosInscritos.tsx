import React from "react";

const TableSkeletonAlumnosInscritos = () => {
  const rows = new Array(5).fill(null); // Número de filas del skeleton

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-300">
          <tr>
            {[
              "Nro",
              "Facultad",
              "Programa",
              "Código Postulante",
              "Apellido Paterno",
              "Apellido Materno",
              "Nombres",
              "Nro Documento",
              "Teléfono Fijo",
              "Teléfono Celular",
              "Correo Electrónico",
              "Fecha Nacimiento",
              "País",
              "Sexo",
              "Estado Civil",
              "Domicilio",
              "Bachiller",
              "Universidad Bachiller",
              "Año Bachiller",
              "Magister",
              "Universidad Magister",
              "Año Magister",
              "Centro Laboral",
              "Cargo Actual",
              "Año Cargo",
              "Fecha Hora Inscripción",
              "Ap Casada",
              "Discapacidad",
              "Tipo Discapacidad",
            ].map((header, index) => (
              <th
                key={index}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {rows.map((_, rowIndex) => (
            <tr key={rowIndex}>
              {new Array(30).fill(null).map((_, colIndex) => (
                <td
                  key={colIndex}
                  className="px-6 py-4 whitespace-nowrap text-sm text-gray-500"
                >
                  <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={30} className="px-6 py-3">
              <div className="flex justify-start gap-5 items-center">
                <button
                  disabled
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded opacity-50 cursor-not-allowed"
                >
                  Anterior
                </button>
                <span className="text-sm text-gray-700">Cargando...</span>
                <button
                  disabled
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded opacity-50 cursor-not-allowed"
                >
                  Siguiente
                </button>
              </div>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
};

export default TableSkeletonAlumnosInscritos;
