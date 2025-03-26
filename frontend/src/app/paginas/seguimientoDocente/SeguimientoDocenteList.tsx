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
              <h3 className="font-semibold">
                {seg.docente.nombre} - {seg.curso.nombre}
              </h3>
              <p>
                Ciclo: {seg.curso.ciclo} | Sección: {seg.curso.seccion}
              </p>
              <p>Maestría: {seg.curso.programa.nombre}</p>

              {/* Renderizar clases */}
              <div className="mt-2">
                <h4 className="font-semibold">Clases:</h4>
                <div className="grid grid-cols-4 gap-2">
                  {Object.keys(seg.clases).map((numClase) => (
                    <SeguimientoDocenteClase
                      key={numClase}
                      seguimiento={seg}
                      numeroClase={parseInt(numClase)}
                      editClase={editClase}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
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
