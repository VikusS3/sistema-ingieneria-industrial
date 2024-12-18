import { AlumnosInscritosTableProps } from "@/src/app/types";

export const TableAlumnosInscritos: React.FC<AlumnosInscritosTableProps> = ({
  alumnosInscritos,
  // handlePageChange,
  // totalPages,
  // currentPage,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-300">
          <tr>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Nro
            </th>
            {/* <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Facultad
            </th> */}
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Programa
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Código Postulante
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Apellido Paterno
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Apellido Materno
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Nombres
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Nro Documento
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Teléfono Fijo
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Teléfono Celular
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Correo Electrónico
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Fecha Nacimiento
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              País
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Sexo
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Estado Civil
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Domicilio
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Bachiller
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Universidad Bachiller
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Año Bachiller
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Magister
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Universidad Magister
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Año Magister
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Centro Laboral
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Cargo Actual
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Año Cargo
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Fecha Hora Inscripción
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Ap Casada
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Discapacidad
            </th>
            <th
              scope="col"
              className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
            >
              Tipo Discapacidad
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {alumnosInscritos.map((alumno) => (
            <tr key={alumno.nro}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.nro}
              </td>
              {/* <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.facultad}
              </td> */}
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.programa}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.codigo_postulante}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.apellido_paterno}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.apellido_materno}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.nombres}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.nro_documento}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.telefono_fijo}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.telefono_celular}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.correo_electronico}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.fecha_nacimiento}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.pais}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.sexo}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.estado_civil}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.domicilio}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.bachiller}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.universidad_bachiller}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.año_bachiller}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.magister}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.universidad_magister}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.año_magister}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.centro_laboral}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.cargo_actual}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.año_cargo}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.fecha_hora_inscripcion}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.ap_casada}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.discapacidad}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {alumno.tipo_discapacidad}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={30} className="px-6 py-3">
              <div className="flex justify-start gap-5 items-center">
                {/* <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50"
                >
                  Anterior
                </button>
                <span className="text-sm text-gray-700">
                  Página {currentPage} de {totalPages}
                </span>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50"
                >
                  Siguiente
                </button> */}
              </div>
            </td>
          </tr>
        </tfoot>
      </table>

      <footer className="flex flex-col items-center mt-4 space-y-2">
        <p className="text-sm text-gray-500 text-center">
          Si subes un archivo de postulantes, refresca la página para ver los
          cambios o haz click en el botón de refrescar.
        </p>
        <p className="text-sm text-red-500 text-center">
          Si buscas un registro en específico, usa el buscador y recuerda que si
          no lo ves, pasa de página en página.
        </p>
      </footer>
    </div>
  );
};
