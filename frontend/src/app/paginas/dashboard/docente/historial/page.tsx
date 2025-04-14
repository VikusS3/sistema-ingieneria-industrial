"use client";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import PaginationsButtons from "@/src/app/components/ui/PaginationsButtons";
import {
  ITEMS_PER_PAGE,
  ITEMS_PER_PAGE_OPTIONS,
} from "@/src/app/constants/historialMarcacion";
import { useHistorialMarcacion } from "@/src/app/hooks/Marcacion/useHistorialMarcacion";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const searchParams = useSearchParams();
  const [idCurso, setIdCurso] = useState<string>("");

  // Obtener el id del docente del localStorage
  let idDocente = "";
  try {
    const usuario = localStorage.getItem("usuario");
    if (usuario) {
      const parsed = JSON.parse(usuario);
      idDocente = parsed.dni?.toString() ?? "";
    }
  } catch (error) {
    console.error("Error parsing usuario from localStorage:", error);
  }

  const { historial, loading, refetchHistorial } = useHistorialMarcacion(
    idCurso,
    idDocente
  );

  //Estados para la paginacion
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(ITEMS_PER_PAGE);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) setIdCurso(id);
  }, [searchParams]);

  //Calculos para la paginacion
  const totalPages = Math.ceil(historial.length / itemsPerPage);
  const paginatedData = historial.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">
            Cargando historial...
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Por favor, espera mientras cargamos la información.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 sm:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-6 sm:p-10 mt-8 mb-12">
        <BackButton
          href="/paginas/dashboard/docente"
          title="Volver"
          className="inline-flex items-center bg-blue-500 text-white font-semibold rounded-full px-5 py-2 mb-6 hover:bg-blue-600 transition"
        />

        <h1 className="text-4xl font-bold text-center text-indigo-700 mb-10">
          Historial de Marcación
        </h1>

        {/* Botón actualizar */}
        <div className="flex justify-between items-center mb-6 flex-col sm:flex-row gap-4">
          <button
            onClick={() => refetchHistorial()}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg transition"
          >
            Actualizar Historial
          </button>

          {/* Selector de registros por página */}
          <div className="flex items-center gap-3">
            <span className="text-gray-700 font-medium text-base">
              Registros por página:
            </span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded-md px-3 py-2 text-gray-700 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {historial.length > 0 ? (
          <>
            <div className="overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
              <table className="min-w-full text-left bg-white">
                <thead className="bg-indigo-100 text-indigo-800 text-base font-semibold">
                  <tr>
                    <th className="px-6 py-4">Fecha</th>
                    <th className="px-6 py-4">Horario</th>
                    <th className="px-6 py-4">Entrada</th>
                    <th className="px-6 py-4">Salida</th>
                  </tr>
                </thead>
                <tbody className="text-gray-800 text-base">
                  {paginatedData.map((item, index) => (
                    <tr
                      key={item.registro_id}
                      className={`border-t hover:bg-indigo-50 transition ${
                        index === 0 ? "bg-yellow-50 font-semibold" : ""
                      }`}
                    >
                      <td className="px-6 py-3">{item.fecha_clase}</td>
                      <td className="px-6 py-3">
                        {item.clase_inicio} - {item.clase_fin} HRS.
                      </td>
                      <td className="px-6 py-3">
                        {item.hora_entrada?.split(" ")[1] ?? "--"} HRS.
                      </td>
                      <td className="px-6 py-3">
                        {item.hora_salida?.split(" ")[1] ?? "--"} HRS.
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-center mt-8">
              <PaginationsButtons
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
              />
            </div>
          </>
        ) : (
          <p className="text-center text-gray-600 text-lg mt-8">
            No hay registros de marcación disponibles.
          </p>
        )}
      </div>
    </div>
  );
}
