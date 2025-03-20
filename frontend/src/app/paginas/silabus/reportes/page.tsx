"use client";
import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import useReporteSilabus from "@/src/app/hooks/Silabus/useReporteSilabus";
export default function DownloadButton() {
  const {
    pdfUrl,
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handleDownloadSilabusNoEntregados,
    handlePreviewSilabusNoEntregados,
    handlePreviewSilabusPorgrama,
  } = useReporteSilabus();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-8">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-2xl shadow-2xl">
        <BackToDashboardReportes />

        <h2 className="text-4xl font-bold text-gray-800 mb-10 text-center border-b pb-4">
          Reporte de Sílabus
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Sección de botones entregados */}
          <div className="p-6 border border-gray-200 rounded-2xl shadow-xl bg-gradient-to-br from-white to-gray-50 flex flex-col justify-between">
            <h3 className="text-lg font-semibold text-center text-gray-700 mb-4">
              Sílabus Entregados
            </h3>
            <div className="flex flex-col gap-4 w-full">
              <button
                className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all"
                onClick={handlePreview}
              >
                <Eye className="w-5 h-5" />
                Ver Reporte
              </button>
              <button
                className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-all"
                onClick={handleDownload}
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Reporte
              </button>
            </div>
          </div>

          {/* Sección de botones no entregados */}
          <div className="p-6 border border-gray-200 rounded-2xl shadow-xl bg-gradient-to-br from-white to-gray-50 flex flex-col justify-between">
            <h3 className="text-lg font-semibold text-center text-gray-700 mb-4">
              Sílabus No Entregados
            </h3>
            <div className="flex flex-col gap-4 w-full">
              <button
                className="flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-all"
                onClick={handlePreviewSilabusNoEntregados}
              >
                <Eye className="w-5 h-5" />
                Ver Reporte
              </button>
              <button
                className="flex items-center justify-center gap-2 px-4 py-3 bg-yellow-500 text-white font-semibold rounded-xl hover:bg-yellow-600 transition-all"
                onClick={handleDownloadSilabusNoEntregados}
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Reporte
              </button>
            </div>
          </div>

          {/* Filtrar por programa */}
          <div className="p-6 border border-gray-200 rounded-2xl shadow-xl bg-gradient-to-br from-white to-gray-50 flex flex-col justify-center">
            <h3 className="text-lg font-semibold text-center text-gray-700 mb-4">
              Filtrar por Programa
            </h3>
            <select
              className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-700"
              onChange={(e) => handlePreviewSilabusPorgrama(e.target.value)}
            >
              <option value="">Selecciona un programa</option>
              {reporteButtons.map((button) => (
                <option key={button.code} value={button.code}>
                  {button.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Vista previa del PDF */}
        {pdfUrl && (
          <div className="bg-white border border-gray-300 rounded-2xl shadow-xl p-8 mt-12">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Vista Previa del Reporte
            </h3>
            <div className="rounded-lg overflow-hidden">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
