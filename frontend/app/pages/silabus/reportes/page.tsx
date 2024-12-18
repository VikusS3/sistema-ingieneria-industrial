"use client";
import { useCallback, useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/app/lib/axiosConfig";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { Eye, DownloadIcon } from "lucide-react";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { pdfjs } from "react-pdf";
import { BackToDashboardReportes } from "@/app/components/BackToDashboardReporte";
import { reporteButtons } from "@/app/constants/reporteOptions";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const defaultLayout = defaultLayoutPlugin();
  const pdfjsVersion = pdfjs.version;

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
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/75 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Silabus
        </h2>

        <div className="flex justify-center gap-6 mb-6 flex-wrap">
          <div className="p-6 border rounded-lg shadow-md flex flex-col items-center bg-white w-full md:w-auto">
            <div className="flex flex-col gap-4">
              <button
                className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                onClick={handlePreview}
              >
                <Eye className="w-5 h-5" />
                Ver Reporte de Silabus Entregados
              </button>
              <button
                className="flex items-center gap-2 px-4 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
                onClick={handleDownload}
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Reporte de Silabus Entregados
              </button>
            </div>

            <div className="flex flex-col gap-4 mt-6">
              <button
                className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition"
                onClick={handlePreviewSilabusNoEntregados}
              >
                <Eye className="w-5 h-5" />
                Ver Reporte de Silabus No Entregados
              </button>
              <button
                className="flex items-center gap-2 px-4 py-3 bg-yellow-600 text-white font-semibold rounded-lg hover:bg-yellow-700 transition"
                onClick={handleDownloadSilabusNoEntregados}
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Reporte de Silabus No Entregados
              </button>
            </div>
          </div>

          <div className="p-6 border rounded-lg shadow-md flex flex-col items-center bg-gray-100 w-full md:w-auto">
            <div className="text-lg font-semibold text-gray-700 text-center mb-4">
              Filtrar por Programa Académico
            </div>
            <select
              className="w-64 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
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

        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Sustentaciones
            </h3>
            <div>
              {typeof window !== "undefined" && (
                <Worker
                  workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.js`}
                >
                  <Viewer fileUrl={pdfUrl} plugins={[defaultLayout]} />
                </Worker>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
