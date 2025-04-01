import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";

export default function useReporteSilabus() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = () => {
    downloadPDF("reporte/silabus-pdf", "reporte-silabus-pdf.pdf");
  };

  const handlePreview = async () => {
    const url = await fetchPDFPreview("reporte/silabus-pdf");
    if (typeof url === "string") {
      setPdfUrl(url);
    } else {
      console.error("Failed to fetch PDF preview:", url);
    }
  };

  const handleDownloadSilabusNoEntregados = () => {
    downloadPDF(
      "reporte/silabus-no-entregados",
      "reporte-silabus-no-entregados.pdf"
    );
  };

  const handlePreviewSilabusNoEntregados = useCallback(async () => {
    const url = await fetchPDFPreview("reporte/silabus-no-entregados");
    if (typeof url === "string") {
      setPdfUrl(url);
    } else {
      console.error("Failed to fetch PDF preview:", url);
    }
  }, []);

  const handlePreviewSilabusPorgrama = useCallback(async (codigo: string) => {
    const url = await fetchPDFPreview(`reporte/silabus-programa/${codigo}`);
    if (typeof url === "string") {
      setPdfUrl(url);
    } else {
      console.error("Failed to fetch PDF preview:", url);
    }
  }, []);

  return {
    pdfUrl,
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handleDownloadSilabusNoEntregados,
    handlePreviewSilabusNoEntregados,
    handlePreviewSilabusPorgrama,
  };
}
