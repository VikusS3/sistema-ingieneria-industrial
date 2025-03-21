"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteSustentacionesButtons } from "@/src/app/constants/reporteOptions";
import ReporteButtonView from "@/src/app/components/reportes/ReporteButtonView";
import ReporteButtonDownload from "@/src/app/components/reportes/ReporteButtonDownload";
import useReporteSustentaciones from "@/src/app/hooks/Sustentaciones/useReporteSustentaciones";
export default function DownloadButton() {
  const { pdfUrl, PdfViewerComponent, handleDownload, handlePreview } =
    useReporteSustentaciones();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-8 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-2xl space-y-8">
        <BackToDashboardReportes />

        <h2 className="text-4xl font-bold text-indigo-700 text-center">
          Reporte de Sustentaciones
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reporteSustentacionesButtons.map((button) => (
            <div
              key={button.code}
              className="flex flex-col items-center bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <span className="text-indigo-600 text-3xl mb-4">📝</span>
              <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
                {button.title}
              </h3>
              <p className="text-gray-600 text-sm text-center mb-4">
                Consulta y descarga el reporte detallado.
              </p>
              <div className="flex gap-3 w-full justify-center">
                <ReporteButtonView
                  title="Ver"
                  onClick={() => handlePreview(`reporte/${button.code}`)}
                />
                <ReporteButtonDownload
                  title="Descargar"
                  onClick={() =>
                    handleDownload(
                      `reporte/${button.code}`,
                      `reporte-${button.code}.pdf`
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>

        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-6">
            <h3 className="text-2xl font-semibold text-gray-700 mb-4 text-center">
              Vista Previa del Reporte de Sustentaciones
            </h3>
            <div className="w-full h-[600px] rounded-lg overflow-hidden">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
