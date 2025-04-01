/* eslint-disable @typescript-eslint/no-explicit-any */
import Swal from "sweetalert2";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import { useCallback, useState } from "react";
import dynamic from "next/dynamic";

export default function useReporteMesaDeAyuda() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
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

  return {
    pdfUrl,
    selectedMonth,
    selectedYear,
    setSelectedMonth,
    setSelectedYear,
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handlePreviewByMonthYear,
  };
}
