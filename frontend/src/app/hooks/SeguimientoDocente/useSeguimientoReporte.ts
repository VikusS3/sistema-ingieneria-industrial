import { useState } from "react";
import dynamic from "next/dynamic";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";

export default function useSeguimientoReporte() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );
  const handleDownload = () => {
    downloadPDF(
      "reporte/seguimiento-docente-general",
      "reporte-seguimiento-docente.pdf"
    );
  };

  const handlePreview = async () => {
    const result = await fetchPDFPreview("reporte/seguimiento-docente-general");
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadReportePrograma = (codigoPrograma: string) => {
    downloadPDF(
      `reporte/seguimiento-docente-por-programa/${codigoPrograma}`,
      `reporte-seguimiento-docente-programa-${codigoPrograma}.pdf`
    );
  };

  const handlePreviewReportePrograma = async (codigoPrograma: string) => {
    const result = await fetchPDFPreview(
      `reporte/seguimiento-docente-por-programa/${codigoPrograma}`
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
    handleDownloadReportePrograma,
    handlePreviewReportePrograma,
    PdfViewerComponent,
  };
}
