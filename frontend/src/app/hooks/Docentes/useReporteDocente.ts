import { useState } from "react";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import dynamic from "next/dynamic";

export default function useReporteDocente() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = () => {
    downloadPDF("reporte/docentes-pdf", "reporte-docentes.pdf");
  };

  const handlePreview = async () => {
    const result = await fetchPDFPreview("reporte/docentes-pdf");
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  //funcion para pasarle el endpoint correcto a la funcion de descarga
  const handlePreviewDocentePorGrado = async (grado: string) => {
    const result = await fetchPDFPreview(`reporte/docentes-grado/${grado}`);
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewDocentePorContrato = async (contrato: string) => {
    const result = await fetchPDFPreview(
      `reporte/docentes-contrato/${contrato}`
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
    handlePreviewDocentePorGrado,
    handlePreviewDocentePorContrato,
  };
}
