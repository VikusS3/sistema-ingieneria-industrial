"use client";

import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import useReporteDocente from "@/src/app/hooks/Docentes/useReporteDocente";
export default function DownloadButton() {
  const {
    pdfUrl,
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handlePreviewDocentePorGrado,
    handlePreviewDocentePorContrato,
  } = useReporteDocente();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-2xl space-y-8">
        {/* Botón de regreso al dashboard */}
        <BackToDashboardReportes />

        {/* Título principal */}
        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Docentes
        </h2>

        {/* Botones principales */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <button
            className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-blue-700 transition-all"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte Completo
          </button>

          <button
            className="flex items-center gap-2 px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-green-700 transition-all"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte
          </button>
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Filtro por Grado Académico */}
          <div className="p-6 border border-gray-200 rounded-xl shadow-md bg-gray-50 space-y-4 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-700 text-center flex items-center justify-center gap-2">
              🎓 Grado Académico
            </h3>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
              onChange={(e) => handlePreviewDocentePorGrado(e.target.value)}
            >
              <option value="" disabled selected>
                Selecciona un grado
              </option>
              <option value="magister">Magíster</option>
              <option value="doctor">Doctor</option>
              <option value="PhD">PhD</option>
            </select>
            <p className="text-sm text-gray-500 text-center">
              Filtra por grado académico específico.
            </p>
          </div>

          {/* Filtro por Tipo de Contrato */}
          <div className="p-6 border border-gray-200 rounded-xl shadow-md bg-gray-50 space-y-4 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-700 text-center flex items-center justify-center gap-2">
              🗂️ Tipo de Contrato
            </h3>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-400 focus:outline-none text-gray-700"
              onChange={(e) => handlePreviewDocentePorContrato(e.target.value)}
            >
              <option value="" disabled selected>
                Selecciona un contrato
              </option>
              <option value="Contratado">Contratado</option>
              <option value="Planta">Planta</option>
            </select>
            <p className="text-sm text-gray-500 text-center">
              Filtra por modalidad de contratación.
            </p>
          </div>
        </div>

        {/* Vista previa PDF */}
        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 mt-8">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
              Vista Previa del Reporte
            </h3>
            <div className="h-[750px] rounded-lg overflow-hidden border border-gray-300">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
