"use client";

import { useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/app/lib/axiosConfig";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { Eye, DownloadIcon } from "lucide-react";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { pdfjs } from "react-pdf";
import { BackToDashboardReportes } from "@/app/components/BackToDashboardReporte";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const defaultLayout = defaultLayoutPlugin();
  const pdfjsVersion = pdfjs.version;

  const handleDownload = () => {
    downloadPDF("reporte/docentes-pdf", "reporte-docentes.pdf");
  };

  const handlePreview = async () => {
    const result = await fetchPDFPreview("reporte/docentes-pdf");
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  //funcion para pasarle el endpoint correcto a la funcion de descarga
  const handlePreviewDocentePorGrado = async (grado: string) => {
    const result = await fetchPDFPreview(`reporte/docentes-grado/${grado}`);
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewDocentePorContrato = async (contrato: string) => {
    const result = await fetchPDFPreview(
      `reporte/docentes-contrato/${contrato}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/75 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        {/* Botón de regreso al dashboard */}
        <BackToDashboardReportes />

        {/* Título principal */}
        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Docentes
        </h2>

        <div className="flex flex-col items-center gap-6 mb-8">
          {/* Botones de acciones */}
          <div className="flex justify-center gap-6">
            <button
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white font-bold rounded-full shadow-md hover:bg-blue-600 transition"
              onClick={handlePreview}
            >
              <Eye className="w-5 h-5" />
              Ver Reporte de Docentes
            </button>

            <button
              className="flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-bold rounded-full shadow-md hover:bg-green-600 transition"
              onClick={handleDownload}
            >
              <DownloadIcon className="w-5 h-5" />
              Descargar Reporte de Docentes
            </button>
          </div>

          {/* Sección de filtro por grado académico */}
          <div className="flex flex-wrap w-full justify-center gap-6">
            <div className="w-full max-w-md p-6 border border-gray-300 rounded-lg shadow-lg bg-white">
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                Filtrar por Grado Académico
              </h3>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring focus:ring-blue-300 focus:outline-none"
                onChange={(e) => handlePreviewDocentePorGrado(e.target.value)}
              >
                <option value="" disabled selected>
                  Selecciona un grado
                </option>
                <option value="magister">Magíster</option>
                <option value="doctor">Doctor</option>
                <option value="PhD">PhD</option>
              </select>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Selecciona el grado académico para generar el reporte.
              </p>
            </div>

            {/* Sección de filtro por tipo de contrato */}
            <div className="w-full max-w-md p-6 border border-gray-300 rounded-lg shadow-lg bg-white">
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                Filtrar por Tipo de Contrato
              </h3>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring focus:ring-blue-300 focus:outline-none"
                onChange={(e) =>
                  handlePreviewDocentePorContrato(e.target.value)
                }
              >
                <option value="" disabled selected>
                  Selecciona un contrato
                </option>
                <option value="Contratado">Contratado</option>
                <option value="Planta">Planta</option>
              </select>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Selecciona el tipo de contrato para generar el reporte.
              </p>
            </div>
          </div>
        </div>

        {pdfUrl && (
          <div className="bg-white border w-full border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Docentes
            </h3>
            <div className="h-[750px]">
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
