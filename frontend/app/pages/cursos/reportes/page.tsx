"use client";
import { useCallback, useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/app/lib/axiosConfig";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { version as pdfjsVersion } from "pdfjs-dist";
import { BackToDashboardReportes } from "@/app/components/BackToDashboardReporte";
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
    if (url) {
      setPdfUrl(url);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/75 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Cursos
        </h2>

        <div className="flex justify-center gap-4 mb-6 flex-wrap">
          <ReporteButtonView
            title="Ver Reporte de Cursos MII"
            onClick={() => handlePreview("reporte-cursos/MII")}
          />

          <ReporteButtonDownload
            title="Descargar Reporte de Cursos MII"
            onClick={() =>
              handleDownload("reporte-cursos/MII", "reporte-cursos-MII.pdf")
            }
          />

          <ReporteButtonView
            title="Ver Reporte de Cursos MDE"
            onClick={() => handlePreview("reporte-cursos/MDE")}
          />

          <ReporteButtonDownload
            title="Descargar Reporte de Cursos MDE"
            onClick={() =>
              handleDownload("reporte-cursos/MDE", "reporte-cursos-MDE.pdf")
            }
          />

          <ReporteButtonView
            title="Ver Reporte de Cursos MDS"
            onClick={() => handlePreview("reporte-cursos/MDS")}
          />

          <ReporteButtonDownload
            title="Descargar Reporte de Cursos MDS"
            onClick={() =>
              handleDownload("reporte-cursos/MDS", "reporte-cursos-MDS.pdf")
            }
          />

          <ReporteButtonView
            title="Ver Reporte de Cursos MPRL"
            onClick={() => handlePreview("reporte-cursos/MPRL")}
          />

          <ReporteButtonDownload
            title="Descargar Reporte de Cursos MPRL"
            onClick={() =>
              handleDownload("reporte-cursos/MPRL", "reporte-cursos-MPRL.pdf")
            }
          />

          <ReporteButtonView
            title="Ver Reporte de Cursos DII"
            onClick={() => handlePreview("reporte-cursos/DII")}
          />

          <ReporteButtonDownload
            title="Descargar Reporte de Cursos DII"
            onClick={() =>
              handleDownload("reporte-cursos/DII", "reporte-cursos-DII.pdf")
            }
          />

          <ReporteButtonView
            title="Ver Reporte de Cursos DGE"
            onClick={() => handlePreview("reporte-cursos/DGE")}
          />

          <ReporteButtonDownload
            title="Descargar Reporte de Cursos DGE"
            onClick={() =>
              handleDownload("reporte-cursos/DGE", "reporte-cursos-DGE.pdf")
            }
          />
        </div>

        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Cursos
            </h3>

            <div className="h-[750px]">
              <Worker
                workerUrl={`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsVersion}/pdf.worker.min.js`}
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
