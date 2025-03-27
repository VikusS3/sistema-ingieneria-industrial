import { useState } from "react";
import SeguimientoDocenteClase from "./SeguimientoDocenteClase";
import { SeguimientoDocenteListProps } from "../../types/SeguimientoDocenteType";
import { Eye, EyeClosed, File, Trash2 } from "lucide-react";
import {
  ITEMS_PER_PAGE,
  ITEMS_PER_PAGE_OPTIONS,
} from "../../constants/seguimientoDocente";

const SeguimientoDocenteList = ({
  loading,
  error,
  seguimientos,
  editClase,
  deleteSeguimientoRegistro,
  handleDownLoadSeguimientoDocentePdf,
}: SeguimientoDocenteListProps) => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(ITEMS_PER_PAGE);

  //const [editando, setEditando] = useState<SeguimientoDocente | null>(null);

  // Calcular la cantidad total de páginas
  const totalPages = Math.ceil(seguimientos.length / itemsPerPage);

  // Obtener los elementos de la página actual
  const paginatedData = seguimientos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">
        📋 Lista de Seguimientos
      </h2>

      {loading && <p className="text-blue-500 text-center">Cargando...</p>}
      {error && (
        <p className="text-red-500 text-center font-semibold">{error}</p>
      )}

      {/* Selector de registros por página */}
      <div className="flex justify-end items-center gap-4">
        <span className="text-gray-700 font-medium">Registros por página:</span>
        <select
          value={itemsPerPage}
          onChange={(e) => {
            setItemsPerPage(Number(e.target.value));
            setCurrentPage(1); // Reiniciar a la primera página cuando se cambia la cantidad
          }}
          className="border border-gray-300 rounded-lg px-3 py-2 bg-white text-gray-700 shadow-sm"
        >
          {ITEMS_PER_PAGE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {seguimientos.length === 0 ? (
        <p className="text-center text-gray-500">
          No hay registros de seguimiento.
        </p>
      ) : (
        <>
          <ul className="space-y-6">
            {paginatedData.map((seg) => (
              <li
                key={seg.id_seguimiento}
                className="bg-white border border-gray-200 shadow-lg rounded-lg p-6"
              >
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() =>
                    setExpanded(
                      expanded === seg.id_seguimiento
                        ? null
                        : seg.id_seguimiento
                    )
                  }
                >
                  <h3 className="text-lg font-semibold text-gray-900">
                    {seg.docente.nombre} - {seg.curso.nombre}
                  </h3>
                  <button className="text-sm text-blue-600 flex items-center gap-2 font-medium hover:text-blue-800">
                    {expanded === seg.id_seguimiento ? (
                      <>
                        <EyeClosed className="w-5 h-5" />
                        <span>Ocultar Clases</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-5 h-5" />
                        <span>Mostrar Clases</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-gray-700 mt-2">
                  <strong>Ciclo:</strong> {seg.curso.ciclo} |{" "}
                  <strong>Sección:</strong> {seg.curso.seccion}
                </p>
                <p className="text-gray-700">
                  <strong>Maestría:</strong> {seg.curso.programa.nombre}
                </p>

                {expanded === seg.id_seguimiento && (
                  <div className="mt-4 overflow-hidden animate-fade-in">
                    <table className="w-full border border-gray-300 rounded-lg">
                      <thead>
                        <tr className="bg-gray-200 text-gray-700">
                          <th className="p-3 text-left">Clase</th>
                          <th className="p-3 text-left">Asistencia</th>
                          <th className="p-3 text-left">Material</th>
                          <th className="p-3 text-left">Grabación</th>
                          <th className="p-3 text-left">Observaciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.keys(seg.clases).map((numClase) => (
                          <SeguimientoDocenteClase
                            key={numClase}
                            seguimiento={seg}
                            numeroClase={parseInt(numClase)}
                            editClase={editClase}
                          />
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                <div className="flex justify-end mt-4 gap-5">
                  {/* Botón Editar */}
                  {/* <button
                    onClick={() => setEditando(seg)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-600 transition-all"
                  >
                    <Edit className="w-5 h-5 inline-block mr-1" /> Editar
                  </button> */}
                  <button
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-600 transition-all duration-200 flex items-center justify-center"
                    onClick={() =>
                      handleDownLoadSeguimientoDocentePdf(
                        seg.id_seguimiento,
                        seg.docente.nombre
                      )
                    }
                  >
                    <File className="w-5 h-5 inline-block mr-1" /> Descargar PDF
                  </button>
                  <button
                    onClick={() =>
                      deleteSeguimientoRegistro(seg.id_seguimiento)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 transition-all duration-200"
                  >
                    <Trash2 className="w-5 h-5 inline-block mr-1" /> Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Paginación */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-md shadow-md transition-all duration-200 ${
                currentPage === 1
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              Anterior
            </button>
            <span className="font-medium text-gray-700">
              Página {currentPage} de {totalPages}
            </span>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-md shadow-md transition-all duration-200 ${
                currentPage === totalPages
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}
            >
              Siguiente
            </button>
          </div>
        </>
      )}
      {/* Modal de edición
      {editando && (
        <EditSeguimientoModal
          seguimiento={editando}
          onClose={() => setEditando(null)}
          onSave={editarRegistro}
        />
      )} */}
    </div>
  );
};

export default SeguimientoDocenteList;
