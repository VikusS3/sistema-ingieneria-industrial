"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import Select from "react-select";
import { DownloadIcon } from "lucide-react";
import { useState } from "react";
import useReporteCursos from "@/src/app/hooks/Cursos/useReporteCursos";
import { toast } from "sonner";

export default function DownloadButton() {
  const [semestre, setSemestre] = useState("");

  const { PdfViewerComponent, handlePreview, pdfUrl, handleDownloadExcel } =
    useReporteCursos();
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
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <span className="text-blue-600 font-bold">2</span> Generar Código
              de Cursos
            </h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                name="semestre"
                id="semestre"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={semestre}
                onChange={(e) => setSemestre(e.target.value)}
              >
                <option value="">Seleccione un semestre</option>
                <option value="1">Semestre 1</option>
                <option value="2">Semestre 2</option>
              </select>
              <button
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition-colors disabled:opacity-50"
                onClick={() => {
                  if (!semestre) {
                    toast("Por favor seleccione un semestre");
                    return;
                  }
                  handleDownloadExcel(
                    "exportar-cursos",
                    `reporte-cursos-${semestre}-${new Date().getFullYear()}.xlsx`,
                    parseInt(semestre)
                  );
                }}
                disabled={!semestre}
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Excel
              </button>
            </div>
          </div>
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
