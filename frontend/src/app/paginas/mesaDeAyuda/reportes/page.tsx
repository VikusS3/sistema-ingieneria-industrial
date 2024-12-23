/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useCallback, useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/src/app/lib/axiosConfig";
import { BackToDashboardReportes } from "@/src/app/components/BackToDashboardReporte";
import ReporteButtonView from "@/src/app/components/reportes/ReporteButtonView";
import ReporteButtonDownload from "@/src/app/components/reportes/ReporteButtonDownload";
import { reporteMesaDeAyudaButtons } from "@/src/app/constants/reporteOptions";
import { months } from "@/src/app/constants/days";
import Swal from "sweetalert2";
import dynamic from "next/dynamic";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/PdfViewerComponent")
  );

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
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-8 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-xl shadow-xl">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center border-b pb-4">
          Reporte de Mesa de Ayuda
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reporteMesaDeAyudaButtons.map((button) => (
            <div
              key={button.code}
              className="p-6 border rounded-lg shadow-lg flex flex-col items-center bg-gray-50 hover:bg-gray-100 transition"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                {button.title}
              </h3>
              <div className="flex gap-4">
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

        <div className="bg-gray-50 border border-gray-200 rounded-lg shadow p-6 mt-8">
          <h3 className="text-xl font-medium text-gray-800 mb-6 text-center">
            Filtrar por Mes y Año
          </h3>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-6">
            <select
              value={selectedMonth || ""}
              onChange={(e) => setSelectedMonth(Number(e.target.value))}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-500"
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
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-500"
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
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition shadow-md"
            >
              Generar Reporte
            </button>
          </div>
        </div>

        {pdfUrl && (
          <div className="mt-8">
            <div className="bg-gray-50 border border-gray-200 rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-medium text-gray-800 mb-6 text-center">
                Vista Previa del Reporte de Mesa de Ayuda
              </h3>

              <div className="overflow-hidden rounded-lg shadow">
                <PdfViewerComponent pdfUrl={pdfUrl} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
