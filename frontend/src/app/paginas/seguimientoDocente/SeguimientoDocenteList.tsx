import { useState } from "react";
import SeguimientoDocenteClase from "./SeguimientoDocenteClase";
import { SeguimientoDocente } from "../../types/SeguimientoDocenteType";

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
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Lista de Seguimientos</h2>
      {loading && <p>Cargando...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {seguimientos.length === 0 ? (
        <p className="text-center">No hay registros de seguimiento.</p>
      ) : (
        <ul className="space-y-4">
          {seguimientos.map((seg) => (
            <li
              key={seg.id_seguimiento}
              className="border p-4 rounded-lg shadow-md"
            >
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() =>
                  setExpanded(
                    expanded === seg.id_seguimiento ? null : seg.id_seguimiento
                  )
                }
              >
                <h3 className="font-semibold">
                  {seg.docente.nombre} - {seg.curso.nombre}
                </h3>
                <button className="text-sm text-blue-500">
                  {expanded === seg.id_seguimiento ? "Ocultar" : "Ver Clases"}
                </button>
              </div>
              <p>
                Ciclo: {seg.curso.ciclo} | Sección: {seg.curso.seccion}
              </p>
              <p>Maestría: {seg.curso.programa.nombre}</p>

              {expanded === seg.id_seguimiento && (
                <div className="mt-2">
                  <table className="w-full border mt-2">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="p-2">Clase</th>
                        <th className="p-2">Asistencia</th>
                        <th className="p-2">Material</th>
                        <th className="p-2">Grabación</th>
                        <th className="p-2">Observaciones</th>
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

              <div className="flex justify-end mt-2">
                <button
                  onClick={() => deleteSeguimientoRegistro(seg.id_seguimiento)}
                  className="bg-red-500 text-white px-4 py-2 rounded-md"
                >
                  Eliminar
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
