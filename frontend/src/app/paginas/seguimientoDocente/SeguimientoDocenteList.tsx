import { useState } from "react";
import SeguimientoDocenteClase from "./SeguimientoDocenteClase";
import { SeguimientoDocente } from "../../types/SeguimientoDocenteType";
import { Eye, EyeClosed, Trash2 } from "lucide-react";

interface SeguimientoDocenteListProps {
  loading: boolean;
  error: string | null;
  seguimientos: SeguimientoDocente[];
  editClase: (
    id: number,
    numero_clase: number,
    data: Partial<{
      asistencia: boolean;
      material_subido: boolean;
      clase_grabada: boolean;
      observaciones: string | undefined;
    }>
  ) => Promise<void>;
  deleteSeguimientoRegistro: (id: number) => Promise<void>;
}

const SeguimientoDocenteList = ({
  loading,
  error,
  seguimientos,
  editClase,
  deleteSeguimientoRegistro,
}: SeguimientoDocenteListProps) => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800">
        📋 Lista de Seguimientos
      </h2>

      {/* Mensajes de carga y error */}
      {loading && <p className="text-blue-500 text-center">Cargando...</p>}
      {error && (
        <p className="text-red-500 text-center font-semibold">{error}</p>
      )}

      {/* Sin registros */}
      {seguimientos.length === 0 ? (
        <p className="text-center text-gray-500">
          No hay registros de seguimiento.
        </p>
      ) : (
        <ul className="space-y-6">
          {seguimientos.map((seg) => (
            <li
              key={seg.id_seguimiento}
              className="bg-white border border-gray-200 shadow-lg rounded-lg p-6 transition-all duration-300 hover:shadow-xl"
            >
              {/* Cabecera */}
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() =>
                  setExpanded(
                    expanded === seg.id_seguimiento ? null : seg.id_seguimiento
                  )
                }
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {seg.docente.nombre} - {seg.curso.nombre}
                </h3>
                <button className="text-sm text-blue-600 flex items-center gap-2 font-medium hover:text-blue-800">
                  {expanded === seg.id_seguimiento ? (
                    <>
                      <EyeClosed className="w-5 h-5" />{" "}
                      <span>Ocultar Clases</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-5 h-5" /> <span>Mostrar Clases</span>
                    </>
                  )}
                </button>
              </div>

              {/* Datos principales */}
              <p className="text-gray-700 mt-2">
                <strong>Ciclo:</strong> {seg.curso.ciclo} |{" "}
                <strong>Sección:</strong> {seg.curso.seccion}
              </p>
              <p className="text-gray-700">
                <strong>Maestría:</strong> {seg.curso.programa.nombre}
              </p>

              {/* Tabla de clases con animación */}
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

              {/* Botón de eliminar */}
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => deleteSeguimientoRegistro(seg.id_seguimiento)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-red-600 transition-all duration-200"
                >
                  <Trash2 className="w-5 h-5 inline-block mr-1" /> Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SeguimientoDocenteList;
