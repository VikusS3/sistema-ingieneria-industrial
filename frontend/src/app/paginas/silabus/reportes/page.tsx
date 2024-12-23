"use client";
import { useCallback, useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/src/app/lib/axiosConfig";
import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import dynamic from "next/dynamic";
export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/PdfViewerComponent")
  );

  const handleDownload = () => {
    downloadPDF("reporte/silabus-pdf", "reporte-silabus-pdf.pdf");
  };

  const handlePreview = async () => {
    const url = await fetchPDFPreview("reporte/silabus-pdf");
    if (typeof url === "string") {
      setPdfUrl(url);
    } else {
      console.error("Failed to fetch PDF preview:", url);
    }
  };

  const handleDownloadSilabusNoEntregados = () => {
    downloadPDF(
      "reporte/silabus-no-entregados",
      "reporte-silabus-no-entregados.pdf"
    );
  };

  const handlePreviewSilabusNoEntregados = useCallback(async () => {
    const url = await fetchPDFPreview("reporte/silabus-no-entregados");
    if (typeof url === "string") {
      setPdfUrl(url);
    } else {
      console.error("Failed to fetch PDF preview:", url);
    }
  }, []);

  const handlePreviewSilabusPorgrama = useCallback(async (codigo: string) => {
    const url = await fetchPDFPreview(`reporte/silabus-programa/${codigo}`);
    if (typeof url === "string") {
      setPdfUrl(url);
    } else {
      console.error("Failed to fetch PDF preview:", url);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 p-8">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-lg shadow-2xl">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center">
          Reporte de Sílabus
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Sección de botones */}
          <div className="p-6 border border-gray-200 rounded-lg shadow-lg bg-gradient-to-br from-white to-gray-50 flex flex-col items-center">
            <div className="flex flex-col gap-4 w-full">
              <button
                className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-all"
                onClick={handlePreview}
              >
                <Eye className="w-5 h-5" />
                Ver Reporte de Sílabus Entregados
              </button>
              <button
                className="flex items-center justify-center gap-2 px-5 py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 transition-all"
                onClick={handleDownload}
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Reporte de Sílabus Entregados
              </button>
            </div>

            <div className="flex flex-col gap-4 w-full mt-6">
              <button
                className="flex items-center justify-center gap-2 px-5 py-3 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-all"
                onClick={handlePreviewSilabusNoEntregados}
              >
                <Eye className="w-5 h-5" />
                Ver Reporte de Sílabus No Entregados
              </button>
              <button
                className="flex items-center justify-center gap-2 px-5 py-3 bg-yellow-500 text-white font-medium rounded-lg hover:bg-yellow-600 transition-all"
                onClick={handleDownloadSilabusNoEntregados}
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Reporte de Sílabus No Entregados
              </button>
            </div>
          </div>

          {/* Filtrar por programa */}
          <div className="p-6 border border-gray-200 rounded-lg shadow-lg bg-gradient-to-br from-gray-50 to-white flex flex-col items-center">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
              Filtrar por Programa Académico
            </h3>
            <select
              className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
              onChange={(e) => handlePreviewSilabusPorgrama(e.target.value)}
            >
              <option value="">Selecciona un programa</option>
              {reporteButtons.map((button) => (
                <option key={button.code} value={button.code}>
                  {button.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Vista previa del PDF */}
        {pdfUrl && (
          <div className="bg-gray-50 border border-gray-300 rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Vista Previa del Reporte
            </h3>
            <div>
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
