"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { useReporteFacultades } from "@/src/app/hooks/Facultades/useReporteFacultades";

export default function DownloadButton() {
  const { pdfUrl, handlePreview, PdfViewerComponent, handleDownload } =
    useReporteFacultades();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6 text-black">
      <div className="max-w-5xl mx-auto p-8 bg-white rounded-3xl shadow-xl space-y-10">
        <BackToDashboardReportes />

        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-indigo-700">
          Reporte de Alumnos Inscritos en Facultades
        </h2>

        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button
            onClick={handlePreview}
            className="bg-indigo-600 hover:bg-indigo-700 transition text-white font-semibold px-6 py-3 rounded-xl shadow-md"
          >
            📄 Generar Reporte
          </button>
          <button
            onClick={handleDownload}
            className="bg-green-600 hover:bg-green-700 transition text-white font-semibold px-6 py-3 rounded-xl shadow-md"
          >
            ⬇️ Descargar Reporte
          </button>
        </div>

        {pdfUrl && (
          <div className="bg-white border border-gray-300 rounded-2xl shadow-lg p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Vista Previa del Reporte
            </h3>
            <div className="w-full h-[600px] rounded-lg overflow-hidden border">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
