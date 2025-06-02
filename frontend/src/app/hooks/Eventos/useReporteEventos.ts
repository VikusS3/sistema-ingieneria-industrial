/* eslint-disable @typescript-eslint/no-explicit-any */
import Swal from "sweetalert2";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import { useState } from "react";
import dynamic from "next/dynamic";

export default function useReporteEventos() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [filtersChanged, setFiltersChanged] = useState<boolean>(false);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = () => {
    downloadPDF("reporte/eventos-pdf", "reporte-eventos.pdf");
  };

  const handlePreview = async () => {
    const url = await fetchPDFPreview("reporte/eventos-pdf");
    if (url) {
      if (typeof url === "string") {
        setPdfUrl(url);
        setFiltersChanged(false);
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
          setFiltersChanged(true);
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

  const handleFiltersChange = (month: number | null, year: number | null) => {
    setSelectedMonth(month);
    setSelectedYear(year);
    setFiltersChanged(true);
  };

  return {
    pdfUrl,
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handlePreviewByMonthYear,
    filtersChanged,
    handleFiltersChange,
    setPdfUrl,
  };
}
