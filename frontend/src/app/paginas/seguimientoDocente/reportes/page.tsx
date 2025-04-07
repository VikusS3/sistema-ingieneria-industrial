"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import useSegumientoReporte from "@/src/app/hooks/SeguimientoDocente/useSeguimientoReporte";
import { DownloadIcon, Eye } from "lucide-react";

export default function Page() {
  const { PdfViewerComponent, handleDownload, handlePreview, pdfUrl } =
    useSegumientoReporte();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-8 text-black">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-3xl shadow-2xl space-y-10">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Segumiento Docente
        </h2>

        <div className="flex justify-center gap-6 flex-wrap">
          <button
            className="flex items-center gap-3 px-6 py-3 bg-blue-500 text-white font-semibold rounded-full shadow-lg hover:bg-blue-600 transition-all"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte de Segumiento Docente
          </button>

          <button
            className="flex items-center gap-3 px-6 py-3 bg-green-500 text-white font-semibold rounded-full shadow-lg hover:bg-green-600 transition-all"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte de Segumiento Docente
          </button>
        </div>
        {/* Vista previa */}
        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Vista Previa del Reporte de Cursos
            </h3>
            <div className="h-[750px]">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
