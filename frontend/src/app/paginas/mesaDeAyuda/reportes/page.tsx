/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import ReporteButtonView from "@/src/app/components/reportes/ReporteButtonView";
import ReporteButtonDownload from "@/src/app/components/reportes/ReporteButtonDownload";
import { reporteMesaDeAyudaButtons } from "@/src/app/constants/reporteOptions";
import { months } from "@/src/app/constants/days";
import useReporteMesaDeAyuda from "@/src/app/hooks/MesaAyuda/useReporteMesaDeAyuda";
import {
  CalendarIcon,
  ClipboardList,
  DownloadIcon,
  Eye,
  FileTextIcon,
} from "lucide-react";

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
  } = useReporteMesaDeAyuda();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-10 text-gray-800">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-3xl shadow-2xl space-y-10">
        <BackToDashboardReportes />

        <h2 className="text-4xl font-extrabold text-gray-800 text-center border-b-2 pb-6 flex items-center justify-center gap-3">
          <FileTextIcon className="w-8 h-8 text-blue-600" />
          Reporte de Mesa de Ayuda
        </h2>

        {/* Grid de botones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reporteMesaDeAyudaButtons.map((button) => (
            <div
              key={button.code}
              className="p-6 border border-gray-200 rounded-2xl shadow-xl flex flex-col items-center bg-gradient-to-br from-white to-gray-50 hover:scale-105 transition-transform"
            >
              <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center flex items-center gap-2">
                <ClipboardList className="w-6 h-6 text-gray-500" />
                {button.title}
              </h3>
              <div className="flex gap-4">
                <ReporteButtonView
                  title="Ver"
                  icon={<Eye className="w-5 h-5" />}
                  onClick={() => handlePreview(`reporte-mesa/${button.code}`)}
                />
                <ReporteButtonDownload
                  title="Descargar"
                  icon={<DownloadIcon className="w-5 h-5" />}
                  onClick={() =>
                    handleDownload(
                      `reporte-mesa/${button.code}`,
                      `reporte-mesa-${button.code}.pdf`
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>

        {/* Filtros */}
        <div className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl shadow-xl p-8 space-y-6">
          <h3 className="text-2xl font-semibold text-gray-700 text-center flex items-center justify-center gap-2">
            <CalendarIcon className="w-6 h-6 text-gray-500" />
            Filtrar por Mes y Año
          </h3>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <div className=" w-full sm:w-auto">
              <select
                value={selectedMonth || ""}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className=" w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">Seleccionar Mes</option>
                {months.map((month) => (
                  <option key={month.value} value={month.value}>
                    {month.label}
                  </option>
                ))}
              </select>
            </div>

            <div className=" w-full sm:w-auto">
              <select
                value={selectedYear || ""}
                onChange={(e) => setSelectedYear(Number(e.target.value))}
                className=" w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                <option value="">Seleccionar Año</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={handlePreviewByMonthYear}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition-all"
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
              Vista Previa del Reporte de Mesa de Ayuda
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
