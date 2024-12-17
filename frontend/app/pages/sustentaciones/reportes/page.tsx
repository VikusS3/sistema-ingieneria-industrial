"use client";
import { useCallback, useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/app/lib/axiosConfig";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { version as pdfjsVersion } from "pdfjs-dist";
import { BackToDashboardReportes } from "@/app/components/BackToDashboardReporte";
import { reporteSustentacionesButtons } from "@/app/constants/reporteOptions";
import ReporteButtonView from "@/app/components/reportes/ReporteButtonView";
import ReporteButtonDownload from "@/app/components/reportes/ReporteButtonDownload";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const defaultLayout = defaultLayoutPlugin();

  const handleDownload = useCallback((endpoint: string, filename: string) => {
    downloadPDF(endpoint, filename);
  }, []);

  const handlePreview = useCallback(async (endpoint: string) => {
    const url = await fetchPDFPreview(endpoint);
    if (typeof url === "string") {
      setPdfUrl(url);
    } else {
      console.error("Failed to fetch PDF preview:", url);
    }
  }, []);

  // const handleDownload = () => {
  //   downloadPDF("reporte/sustentaciones-pdf", "reporte-sustentaciones.pdf");
  // };

  // const handlePreview = async () => {
  //   const url = await fetchPDFPreview("reporte/sustentaciones-pdf");
  //   if (url) {
  //     setPdfUrl(url);
  //   }
  // };

  // const handleDownloadSustentacionesFinalizadas = () => {
  //   downloadPDF(
  //     "reporte/sustentaciones-finalizadas",
  //     "reporte-sustentaciones-finalizadas.pdf"
  //   );
  // };

  // const handlePreviewSustentacionesFinalizadas = async () => {
  //   const url = await fetchPDFPreview("reporte/sustentaciones-finalizadas");
  //   if (url) {
  //     setPdfUrl(url);
  //   }
  // };

  return (
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/75 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Sustentaciones
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reporteSustentacionesButtons.map((button) => (
            <div
              key={button.code}
              className="p-4 border rounded-lg shadow-md flex flex-col items-center bg-gray-100"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                {button.title}
              </h3>
              <div className="flex gap-2">
                <ReporteButtonView
                  title="Ver Reporte"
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
