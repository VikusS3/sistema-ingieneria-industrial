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

  return {
    pdfUrl,
    handleDownload,
    handlePreview,
    PdfViewerComponent,
  };
}
