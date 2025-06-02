"use client";
import { Eye, DownloadIcon, FileTextIcon, CalendarIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { months } from "@/src/app/constants/days";
import useReporteEventos from "@/src/app/hooks/Eventos/useReporteEventos";
import { useEffect } from "react";
export default function DownloadButton() {
  const {
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handlePreviewByMonthYear,
    pdfUrl,
    setPdfUrl,
    selectedMonth,
    selectedYear,
    setSelectedMonth,
    setSelectedYear,
  } = useReporteEventos();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i); // Últimos 10 años

  useEffect(() => {
    setPdfUrl(null);
  }, [setPdfUrl, selectedMonth, selectedYear]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-10 text-gray-800">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-3xl shadow-2xl space-y-10">
        <BackToDashboardReportes />

        <h2 className="text-4xl font-extrabold text-gray-800 text-center">
          Reporte de Eventos
        </h2>

        {/* Botones principales */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition-all"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            <span>Ver Reporte de Eventos</span>
          </button>

          <button
            className="flex items-center gap-3 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl shadow-lg hover:bg-green-700 transition-all"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            <span>Descargar Reporte de Eventos</span>
          </button>
        </div>

        {/* Filtros */}
        <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl shadow-xl p-8 space-y-6">
          <h3 className="text-2xl font-semibold text-gray-700 text-center flex items-center justify-center gap-2">
            <CalendarIcon className="w-6 h-6 text-gray-500" />
            Filtrar por Mes y Año
          </h3>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <select
              value={selectedMonth || ""}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="w-full sm:w-auto border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white"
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
              className="w-full sm:w-auto border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition bg-white"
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
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl shadow-lg hover:bg-purple-700 transition-all"
            >
              <FileTextIcon className="w-5 h-5" />
              Generar Reporte
            </button>
          </div>
        </div>

        {/* Vista previa */}
        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-semibold text-gray-700 mb-6 text-center flex items-center justify-center gap-2">
              <Eye className="w-6 h-6 text-gray-500" />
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
