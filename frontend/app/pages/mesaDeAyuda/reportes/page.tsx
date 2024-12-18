/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useCallback, useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/app/lib/axiosConfig";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { pdfjs } from "react-pdf";
import { BackToDashboardReportes } from "@/app/components/BackToDashboardReporte";
import ReporteButtonView from "@/app/components/reportes/ReporteButtonView";
import ReporteButtonDownload from "@/app/components/reportes/ReporteButtonDownload";
import { reporteMesaDeAyudaButtons } from "@/app/constants/reporteOptions";
import { months } from "@/app/constants/days";
import Swal from "sweetalert2";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const defaultLayout = defaultLayoutPlugin();
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const pdfjsVersion = pdfjs.version;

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

  const handlePreviewByMonthYear = useCallback(async () => {
    if (!selectedMonth || !selectedYear) {
      Swal.fire({
        title: "Error",
        text: "Por favor, selecciona un mes y un año.",
        icon: "error",
        confirmButtonText: "Entendido",
      });
      return;
    }

    try {
      const url = await fetchPDFPreview(
        `reporte-mesa/${selectedMonth}/${selectedYear}`
      );
      if (url) {
        if (typeof url === "string") {
          setPdfUrl(url);
        } else {
          Swal.fire({
            title: "Error",
            text: "Ocurrió un error al generar el reporte.",
            icon: "error",
            confirmButtonText: "Entendido",
          });
        }
      }
    } catch (error: any) {
      if (error.response) {
        const status = error.response.status;

        if (status === 404) {
          Swal.fire({
            title: "Error",
            text: "No se encontraron eventos para el mes y año seleccionados.",
            icon: "error",
            confirmButtonText: "Entendido",
          });
        } else {
          Swal.fire({
            title: "Error",
            text: "Ocurrió un error al generar el reporte.",
            icon: "error",
            confirmButtonText: "Entendido",
          });
        }
      }
    }
  }, [selectedMonth, selectedYear]);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-100 to-gray-200 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Mesa de Ayuda
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reporteMesaDeAyudaButtons.map((button) => (
            <div
              key={button.code}
              className="p-4 border rounded-lg shadow-md flex flex-col items-center bg-gray-50"
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                {button.title}
              </h3>
              <div className="flex gap-2">
                <ReporteButtonView
                  title="Ver Reporte"
                  onClick={() => handlePreview(`reporte-mesa/${button.code}`)}
                />
                <ReporteButtonDownload
                  title="Descargar"
                  onClick={() =>
                    handleDownload(
                      `reporte-mesa/${button.code}`,
                      `reporte-mesa-${button.code}.pdf`
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white border border-gray-200 rounded-lg shadow p-4 mt-6">
          <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
            Filtrar por Mes y Año
          </h3>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-4">
            <select
              value={selectedMonth || ""}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring focus:ring-purple-500"
            >
              <option value="">Seleccionar Mes</option>
              {months.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>

            <select
              value={selectedYear || ""}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring focus:ring-purple-500"
            >
              <option value="">Seleccionar Año</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-center">
            <button
              onClick={handlePreviewByMonthYear}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
            >
              Generar Reporte
            </button>
          </div>
        </div>

        {pdfUrl && (
          <div className="mt-6 col-span-1 md:col-span-2 lg:col-span-3">
            {typeof window !== "undefined" && (
              <Worker
                workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.js`}
              >
                <Viewer fileUrl={pdfUrl} plugins={[defaultLayout]} />
              </Worker>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
