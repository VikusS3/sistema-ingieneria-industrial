import { useState } from "react";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import dynamic from "next/dynamic";

export const useEvaluacionDocente = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = (formularioId: string) => {
    downloadPDF(
      `reporte/evaluacion-docente/${formularioId}`,
      "reporte-evaluacion-docente.pdf"
    );
  };

  const handlePreview = async (formularioId: string) => {
    const result = await fetchPDFPreview(
      `reporte/evaluacion-docente/${formularioId}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadMesaEvaluacion = (formularioId: string) => {
    downloadPDF(
      `reporte/evaluacion-mesa/${formularioId}`,
      "reporte-mesa-evaluacion.pdf"
    );
  };

  const handlePreviewMesaEvaluacion = async (formularioId: string) => {
    const result = await fetchPDFPreview(
      `reporte/evaluacion-mesa/${formularioId}`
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
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handleDownloadMesaEvaluacion,
    handlePreviewMesaEvaluacion,
  };
};
