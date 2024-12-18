/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { months } from "@/app/constants/days";
import Swal from "sweetalert2";

export default function DownloadButton() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const defaultLayout = defaultLayoutPlugin();
  const pdfjsVersion = pdfjs.version;

  const handleDownload = () => {
    downloadPDF("reporte/eventos-pdf", "reporte-eventos.pdf");
  };

  const handlePreview = async () => {
    const url = await fetchPDFPreview("reporte/eventos-pdf");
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
  };

  const handlePreviewByMonthYear = async () => {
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
        `reporte-eventos/${selectedMonth}/${selectedYear}`
      );
      if (url) {
        if (typeof url === "string") {
          setPdfUrl(url);
        } else {
          Swal.fire({
            title: "Error",
            text: "No se encontraron eventos para el mes y año seleccionados.",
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
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i); // Últimos 10 años

  return (
    <div className="min-h-screen bg-gradient-to-r bg-gray-100/75 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-lg shadow-lg">
        <BackToDashboardReportes />

        <h2 className="text-2xl font-bold text-gray-700 mb-6 text-center">
          Reporte de Eventos
        </h2>

        <div className="flex justify-center gap-4 mb-6">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte de Eventos
          </button>

          <button
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition"
            onClick={handleDownload}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar Reporte de Eventos
          </button>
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
          <div className="bg-white border border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Eventos
            </h3>

            <div className="mb-6">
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
