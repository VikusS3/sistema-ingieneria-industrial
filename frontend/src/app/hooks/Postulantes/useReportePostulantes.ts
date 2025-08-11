import { useState } from "react";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import dynamic from "next/dynamic";

export default function useReportePostulantes() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = () => {
    downloadPDF(
      "reporte/alumnos-inscritos-pdf",
      "reporte-alumnos-inscritos.pdf"
    );
  };

  const handlePreview = async () => {
    const result = await fetchPDFPreview("reporte/alumnos-inscritos-pdf");
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewPostulantesSemestre = async (semestre: string) => {
    if (!semestre) {
      setPdfUrl(null);
      return;
    }
    const result = await fetchPDFPreview(
      `reporte/alumnos-inscritos/${semestre}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewPostulantesSemestreVacantes = async (semestre: string) => {
    if (!semestre) {
      setPdfUrl(null);
      return;
    }
    const result = await fetchPDFPreview(
      `reporte/alumnos-programa-inscritos-semestre-pdf/${semestre}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewPostulantesDatosSemestre = async (semestre: string) => {
    if (!semestre) {
      setPdfUrl(null);
      return;
    }
    const result = await fetchPDFPreview(
      `reporte/alumnos-inscritos-data-semestre/${semestre}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewPostulantesCarreras = async (semestre: string) => {
    if (!semestre) {
      setPdfUrl(null);
      return;
    }
    const result = await fetchPDFPreview(
      `reporte/alumnos-inscritos-carreras-pdf/${semestre}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handlePreviewPostulantesCargosLaborales = async (semestre: string) => {
    if (!semestre) {
      setPdfUrl(null);
      return;
    }
    const result = await fetchPDFPreview(
      `reportes/alumnos-inscritos/cargo-laboral-pdf/${semestre}`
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
    PdfViewerComponent,
    handlePreviewPostulantesSemestre,
    handlePreviewPostulantesSemestreVacantes,
    handlePreviewPostulantesDatosSemestre,
    handlePreviewPostulantesCarreras,
    handlePreviewPostulantesCargosLaborales,
  };
}
