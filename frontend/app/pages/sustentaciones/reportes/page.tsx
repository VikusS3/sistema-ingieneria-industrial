"use client";
import { useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/app/lib/axiosConfig";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { Eye, DownloadIcon } from "lucide-react";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { version as pdfjsVersion } from "pdfjs-dist";
import { BackToDashboardReportes } from "@/app/components/BackToDashboardReporte";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const defaultLayout = defaultLayoutPlugin();

  const handleDownload = () => {
    downloadPDF("reporte/sustentaciones-pdf", "reporte-sustentaciones.pdf");
  };

  const handlePreview = async () => {
    const url = await fetchPDFPreview("reporte/sustentaciones-pdf");
    if (url) {
      setPdfUrl(url);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/55 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Sustentaciones
        </h2>

        <div className="flex justify-center gap-4 mb-6">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte de Sustentaciones
          </button>

          <button
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte de Sustentaciones
          </button>
        </div>

        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Sustentaciones
            </h3>
            <div>
              <Worker
                workerUrl={`//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsVersion}/pdf.worker.min.js`}
              >
                <Viewer fileUrl={pdfUrl} plugins={[defaultLayout]} />
              </Worker>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
