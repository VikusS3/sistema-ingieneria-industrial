import { useState } from "react";
import dynamic from "next/dynamic";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";

export default function useReporteDelegado() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );
  const handleDownload = () => {
    downloadPDF("reporte/delegados-pdf", "reporte-delegados.pdf");
  };

  const handlePreview = async () => {
    const result = await fetchPDFPreview("reporte/delegados-pdf");
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewDelegadosPorSemestre = async (semestre: string) => {
    const result = await fetchPDFPreview(
      `reporte/delegados-semestre/${semestre}`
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
    handleDownload,
    handlePreview,
    handlePreviewDelegadosPorSemestre,
    PdfViewerComponent,
  };
}
