import { useState } from "react";
import { fetchPDFPreview, downloadPDF } from "@/src/app/lib/axiosConfig";

export const useReportesHorario = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const handleDownloadDocenteHorario = async (
    id_docente: number,
    nombre: string
  ) => {
    downloadPDF(`reporte-horario/${id_docente}`, `Horario-${nombre}.pdf`);
  };
  const handlePreviewDocenteHorario = async (id_docente: number) => {
    const result = await fetchPDFPreview(`reporte-horario/${id_docente}`);
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadAsistenciaDocente = async (
    id_docente: number,
    nombre: string
  ) => {
    downloadPDF(
      `reporte/asistencia-docente//${id_docente}`,
      `Asistencia-${nombre}.pdf`
    );
  };

  const handlePreviewAsistenciaDocente = async (id_docente: number) => {
    const result = await fetchPDFPreview(
      `reporte/asistencia-docente/${id_docente}`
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
    handleDownloadDocenteHorario,
    handlePreviewDocenteHorario,
    handleDownloadAsistenciaDocente,
    handlePreviewAsistenciaDocente,
  };
};
