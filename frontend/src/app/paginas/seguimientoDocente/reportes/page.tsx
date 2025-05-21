/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import useSegumientoReporte from "@/src/app/hooks/SeguimientoDocente/useSeguimientoReporte";
import { DownloadIcon, Eye } from "lucide-react";
import { useState } from "react";
import Select from "react-select";

export default function Page() {
  const {
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    pdfUrl,
    handlePreviewReportePrograma,
  } = useSegumientoReporte();

  //ver posible mejora
  const [isProgramaSeleccionado, setIsProgramaSeleccionado] = useState(false);

  const handleSelectChange = (option: any) => {
    const selected = !!option;
    setIsProgramaSeleccionado(selected);
    handlePreviewReportePrograma(option?.value ?? "");
  };

  const botonesDeshabilitados = isProgramaSeleccionado;
  const buttonBaseStyle =
    "flex items-center gap-2 px-6 py-3 text-white text-lg font-medium rounded-full shadow transition";

  const generalDisabledStyle = botonesDeshabilitados
    ? "opacity-50 cursor-not-allowed"
    : "";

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

        {/* Filtro de programas y acciones */}
        <section className="bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-inner space-y-6">
          <div className="w-full max-w-md mx-auto">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Programa
            </label>
            <Select
              options={reporteButtons.map((button) => ({
                value: button.code,
                label: button.title,
              }))}
              onChange={handleSelectChange}
              isClearable
              placeholder="Selecciona un programa..."
              classNamePrefix="select"
              className="z-10"
            />
            {isProgramaSeleccionado && (
              <p className="text-sm text-gray-500 text-center">
                Desactiva el filtro de programa para ver el reporte general.
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button
              onClick={handlePreview}
              className={`${buttonBaseStyle} bg-blue-600 hover:bg-blue-700 ${generalDisabledStyle}`}
              disabled={isProgramaSeleccionado}
            >
              <Eye className="w-5 h-5" />
              Ver Reporte General
            </button>

            <button
              onClick={handleDownload}
              className={`${buttonBaseStyle} bg-green-600 hover:bg-green-700 ${generalDisabledStyle}`}
              disabled={isProgramaSeleccionado}
            >
              <DownloadIcon className="w-5 h-5" />
              Descargar Reporte
            </button>
          </div>
        </section>

        {/* Vista previa */}
        {pdfUrl && (
          <section className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-center text-gray-800 mb-4">
              Vista Previa del Reporte
            </h3>
            <div className="h-[750px] overflow-hidden rounded-xl border border-gray-100 shadow-inner">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
