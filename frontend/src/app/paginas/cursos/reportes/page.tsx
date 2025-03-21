"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import Select from "react-select";

import useReporteCursos from "@/src/app/hooks/Cursos/useReporteCursos";

export default function DownloadButton() {
  const { PdfViewerComponent, handlePreview, pdfUrl } = useReporteCursos();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-8 text-black">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-3xl shadow-2xl space-y-10">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Cursos
        </h2>

        {/* Selector de cursos */}
        <div className="flex items-center justify-center gap-4">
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
            className="w-full sm:w-96 z-10"
            classNamePrefix="select"
            required
          />
        </div>

        {/* Grid de botones (diseño aplicado aunque esté comentado) */}
        {/* 
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
        {reporteButtons.map((button) => (
          <div
            key={button.code}
            className="p-6 border border-gray-200 rounded-2xl shadow-lg bg-gradient-to-br from-white to-gray-50 flex flex-col items-center space-y-4 transition hover:scale-105 hover:shadow-2xl"
          >
            <h3 className="text-xl font-semibold text-gray-700 text-center">
              {button.title}
            </h3>
            <div className="flex gap-3">
              <ReporteButtonView
                title="Ver Reporte"
                onClick={() => handlePreview(`reporte-cursos/${button.code}`)}
              />
              <ReporteButtonDownload
                title="Descargar"
                onClick={() =>
                  handleDownload(
                    `reporte-cursos/${button.code}`,
                    `reporte-cursos-${button.code}.pdf`
                  )
                }
              />
            </div>
          </div>
        ))}
      </div>
      */}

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
