/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/BackToDashboardReporte";
import { months } from "@/src/app/constants/days";
import useReporteEventos from "@/src/app/hooks/Eventos/useReporteEventos";
import { BackToDashboardEventos } from "@/src/app/components/BackToDashboardEventos";
export default function DownloadButton() {
  const {
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handlePreviewByMonthYear,
    pdfUrl,
    selectedMonth,
    selectedYear,
    setSelectedMonth,
    setSelectedYear,
  } = useReporteEventos();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i); // Últimos 10 años

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-gray-200 p-8 text-gray-800">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-lg shadow-2xl">
        <BackToDashboardEventos />

        <h2 className="text-3xl font-bold text-gray-700 mb-8 text-center">
          Reporte de Eventos
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition-all"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte de Eventos
          </button>

          <button
            className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition-all"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte de Eventos
          </button>
        </div>

        <div className="bg-gray-50 border border-gray-300 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-medium text-gray-600 mb-6 text-center">
            Filtrar por Mes y Año
          </h3>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">
            <select
              value={selectedMonth || ""}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="w-full sm:w-auto border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Seleccionar Mes</option>
              {months.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>

            <select
              value={selectedYear || ""}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full sm:w-auto border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Seleccionar Año</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handlePreviewByMonthYear}
              className="px-6 py-3 bg-purple-500 text-white font-semibold rounded-lg shadow-md hover:bg-purple-600 transition-all"
            >
              Generar Reporte
            </button>
          </div>
        </div>

        {pdfUrl && (
          <div className="bg-gray-50 border border-gray-300 rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-xl font-medium text-gray-600 mb-6 text-center">
              Vista Previa del Reporte de Eventos
            </h3>

            <div>
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
