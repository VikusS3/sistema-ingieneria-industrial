"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import Select from "react-select";

import useReporteCursos from "@/src/app/hooks/Cursos/useReporteCursos";

export default function DownloadButton() {
  const { PdfViewerComponent, handlePreview, pdfUrl } = useReporteCursos();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 p-6">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-100 space-y-10">
        {/* Botón de regreso */}
        <BackToDashboardReportes />

        {/* Título principal */}
        <h2 className="text-3xl font-bold tracking-tight text-gray-800 text-center">
          📊 Reporte de Cursos
        </h2>

        {/* SECCIÓN 2: Vista previa y Generar código */}
        <section className="flex justify-center items-center">
          {/* Vista previa por curso */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <span className="text-blue-600 font-bold">1</span> Vista Previa
              por Curso
            </h3>
            <Select
              options={reporteButtons.map((button) => ({
                value: button.code,
                label: button.title,
              }))}
              onChange={(option) =>
                handlePreview(`reporte-cursos/${option?.value}`)
              }
              isClearable
              placeholder="Seleccione un curso..."
              className="w-full"
              classNamePrefix="select"
              required
            />
          </div>

          {/* Generar código de cursos */}
        </section>

        {/* Vista previa PDF */}
        {pdfUrl && (
          <section className="bg-gray-50 border border-gray-200 rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
              Vista Previa del Reporte de Cursos
            </h3>
            <div className="h-[750px] overflow-hidden rounded-lg border border-gray-300">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
