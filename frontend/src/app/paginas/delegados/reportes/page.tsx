"use client";
import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { useDelegadoForm } from "@/src/app/hooks/Delegados/useDelegadoForm";
import useReporteDelegado from "@/src/app/hooks/Delegados/useReporteDelegado";

export default function DownloadButton() {
  const { semestres } = useDelegadoForm();
  const {
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handlePreviewDelegadosPorSemestre,
    pdfUrl,
  } = useReporteDelegado();

  return (
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/75 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Delegados
        </h2>

        <div className="flex justify-center gap-4 mb-6">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte de Delegados
          </button>

          <button
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte de Delegados
          </button>
        </div>

        <div className="flex flex-wrap w-full justify-center gap-6">
          <div className="w-full max-w-md p-6 border border-gray-300 rounded-lg shadow-lg bg-white">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
              Filtrar por Semestre
            </h3>
            <select
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm"
              onChange={(e) =>
                handlePreviewDelegadosPorSemestre(e.target.value)
              }
            >
              <option value="">Selecciona un semestre</option>
              {semestres.map((semestre) => (
                <option key={semestre.id_semestre} value={semestre.nombre}>
                  {semestre.nombre}
                </option>
              ))}
            </select>
          </div>
        </div>

        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Delegados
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
