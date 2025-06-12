import dynamic from "next/dynamic";
import { useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/src/app/lib/axiosConfig";

export default function useReporteAsistencia() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = (id_horario: number) => {
    downloadPDF(
      `asistencias/reporte/horario/${id_horario}/asistencia-con-nombres`,
      "reporte-asistencia.pdf"
    );
  };

  const handlePreview = async (id_horario: number) => {
    const result = await fetchPDFPreview(
      `asistencias/reporte/horario/${id_horario}/asistencia-con-nombres`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadSemana = (id_horario: number, semana: number) => {
    downloadPDF(
      `asistencias/reporte/horario/${id_horario}/asistencia-con-nombres/${semana}`,
      "reporte-asistencia.pdf"
    );
  };

  const handlePreviewSemana = async (id_horario: number, semana: number) => {
    const result = await fetchPDFPreview(
      `asistencias/reporte/horario/${id_horario}/asistencia-con-nombres/${semana}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  return {
    pdfUrl,
    setPdfUrl,
    handleDownload,
    handlePreview,
    handleDownloadSemana,
    handlePreviewSemana,
    PdfViewerComponent,
  };
}
