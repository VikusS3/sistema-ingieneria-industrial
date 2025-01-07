"use client";

import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import useReportePostulantes from "@/src/app/hooks/Postulantes/useReportePostulantes";
import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";
import Select from "react-select";

export default function DownloadButton() {
  const {
    pdfUrl,
    handleDownload,
    handlePreview,
    PdfViewerComponent,
    handlePreviewPostulantesSemestre,
  } = useReportePostulantes();
  const { semestres } = useSemestre(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-8 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-xl shadow-xl">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center border-b pb-4">
          Reporte de Alumnos Inscritos
        </h2>

        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-8">
          <button
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte
          </button>

          <button
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow-md hover:bg-green-700 transition"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte
          </button>
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <label
            htmlFor="semestre"
            className="text-lg font-semibold text-gray-800"
          >
            Ver Reporte por Semestre:
          </label>
          <Select
            options={semestres.map((semestre) => ({
              value: semestre.id_semestre,
              label: semestre.nombre,
            }))}
            onChange={(option) =>
              handlePreviewPostulantesSemestre(option?.label || "")
            }
            isClearable
            placeholder="Seleccione un semestre..."
            className="w-64 sm:w-80 z-10"
            classNamePrefix="select"
            required
          />
        </div>

        {pdfUrl && (
          <div className="bg-gray-50 border border-gray-300 rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-xl font-semibold text-gray-700 mb-6 text-center">
              Vista Previa del Reporte de Delegados
            </h3>
            <div className="w-full h-full rounded-lg overflow-hidden">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
