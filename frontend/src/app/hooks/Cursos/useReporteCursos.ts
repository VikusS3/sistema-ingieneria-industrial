import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import {
  fetchPDFPreview,
  downloadPDF,
  downloadExcelReporte,
} from "@/src/app/lib/axiosConfig";

export default function useReporteCursos() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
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

  const handleDownloadExcel = useCallback(
    (endpoint: string, filename: string, semestre: number) => {
      downloadExcelReporte(endpoint, filename, semestre);
    },
    []
  );

  return {
    pdfUrl,
    handleDownload,
    handlePreview,
    handleDownloadExcel,
    PdfViewerComponent,
  };
}
