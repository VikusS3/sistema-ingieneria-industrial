import { useState } from "react";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import dynamic from "next/dynamic";

export const useReporteMatriculados = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = () => {
    downloadPDF(
      "reporte/alumnos-mat-total-cursos",
      "reporte-total-alumnos-curso.pdf"
    );
  };

  const handlePreview = async () => {
    const result = await fetchPDFPreview("reporte/alumnos-mat-total-cursos");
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
  };
};
