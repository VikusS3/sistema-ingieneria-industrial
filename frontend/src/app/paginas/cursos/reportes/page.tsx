"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import Select from "react-select";

import useReporteCursos from "@/src/app/hooks/Cursos/useReporteCursos";

export default function DownloadButton() {
  const { PdfViewerComponent, handlePreview, pdfUrl } = useReporteCursos();
  return (
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/75 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Cursos
        </h2>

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
            className="w-full sm:w-80 z-10"
            classNamePrefix="select"
            required
          />
        </div>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reporteButtons.map((button) => (
            <div
              key={button.code}
              className="p-4 border rounded-lg shadow-md flex flex-col items-center bg-gray-100"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                {button.title}
              </h3>
              <div className="flex gap-2">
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
        </div> */}

        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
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
