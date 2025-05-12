"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import useSegumientoReporte from "@/src/app/hooks/SeguimientoDocente/useSeguimientoReporte";
import { DownloadIcon, Eye } from "lucide-react";
import { useEffect } from "react";
import Select from "react-select";

export default function Page() {
  const {
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    pdfUrl,
    setPdfUrl,
    handlePreviewReportePrograma,
  } = useSegumientoReporte();

  //POSIBLEMENTE ESTO LO MALOGRE :(
  useEffect(() => {
    setPdfUrl(null);
  }, [setPdfUrl]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-6 text-black">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-3xl shadow-2xl space-y-10">
        {/* Encabezado */}
        <header className="space-y-4">
          <BackToDashboardReportes />
          <h2 className="text-3xl font-extrabold text-gray-800 text-center">
            Reporte de Seguimiento Docente
          </h2>
        </header>

        {/* Sección de filtros y acciones */}
        <section className="bg-gray-50 p-6 rounded-2xl shadow-inner border border-gray-200">
          <div className="flex flex-col lg:flex-row justify-center items-center gap-6">
            <div className="w-full max-w-sm">
              <Select
                options={reporteButtons.map((button) => ({
                  value: button.code,
                  label: button.title,
                }))}
                onChange={(option) =>
                  handlePreviewReportePrograma(option?.value ?? "")
                }
                isClearable
                placeholder="Seleccione un programa..."
                classNamePrefix="select"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={handlePreview}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-full shadow hover:bg-blue-700 transition"
              >
                <Eye className="w-5 h-5" />
                Ver Reporte
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-medium rounded-full shadow hover:bg-green-700 transition"
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Reporte
              </button>
            </div>
          </div>
        </section>

        {/* Vista previa */}
        {pdfUrl && (
          <section className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 text-center mb-4">
              Vista Previa del Reporte
            </h3>
            <div className="h-[750px] overflow-hidden rounded-lg">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
