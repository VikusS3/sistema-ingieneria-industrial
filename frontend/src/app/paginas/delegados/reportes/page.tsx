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
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-8 text-black">
      <div className="max-w-5xl mx-auto p-8 bg-white rounded-2xl shadow-2xl space-y-8">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Delegados
        </h2>

        {/* Botones de acciones */}
        <div className="flex justify-center gap-6 flex-wrap">
          <button
            className="flex items-center gap-3 px-6 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-all shadow-md"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte de Delegados
          </button>

          <button
            className="flex items-center gap-3 px-6 py-3 bg-green-500 text-white font-semibold rounded-xl hover:bg-green-600 transition-all shadow-md"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte de Delegados
          </button>
        </div>

        {/* Filtro por semestre */}
        <div className="flex justify-center">
          <div className="w-full max-w-lg p-6 border border-gray-200 rounded-xl shadow-lg bg-gradient-to-br from-white to-gray-50">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
              Filtrar por Semestre
            </h3>
            <select
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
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

        {/* Vista previa */}
        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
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
