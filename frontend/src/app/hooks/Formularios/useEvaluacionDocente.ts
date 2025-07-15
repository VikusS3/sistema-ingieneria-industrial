import { useState } from "react";
import {
  downloadExcelReporte,
  downloadPDF,
  fetchPDFPreview,
} from "@/src/app/lib/axiosConfig";
import dynamic from "next/dynamic";
import { fetchDocentesEncuesta } from "@/src/app/services/encuestaService";
import { useQuery } from "@tanstack/react-query";

export const useEvaluacionDocente = () => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownload = (formularioId: string) => {
    downloadPDF(
      `encuestas/evaluacion-docente/${formularioId}`,
      "reporte-evaluacion-docente.pdf"
    );
  };

  const handlePreview = async (formularioId: string) => {
    const result = await fetchPDFPreview(
      `encuestas/evaluacion-docente/${formularioId}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadIndividual = (formularioId: string, docente: string) => {
    downloadPDF(
      `encuestas/evaluacion-docente-individual/${formularioId}/${docente}`,
      "reporte-evaluacion-docente-individual.pdf"
    );
  };

  const handlePreviewIndividual = async (
    formularioId: string,
    docente: string
  ) => {
    const result = await fetchPDFPreview(
      `encuestas/evaluacion-docente-individual/${formularioId}/${docente}`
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
      `encuestas/evaluacion-mesa/${formularioId}`,
      "reporte-mesa-evaluacion.pdf"
    );
  };

  const handlePreviewMesaEvaluacion = async (formularioId: string) => {
    const result = await fetchPDFPreview(
      `encuestas/evaluacion-mesa/${formularioId}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadCurso = (formularioId: string) => {
    downloadPDF(
      `encuestas/evaluacion-cursos/${formularioId}`,
      "reporte-evaluacion-curso.pdf"
    );
  };

  const handlePreviewCurso = async (formularioId: string) => {
    const result = await fetchPDFPreview(
      `encuestas/evaluacion-cursos/${formularioId}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadCursoExcel = (formularioId: string) => {
    downloadExcelReporte(
      `reportes/cursos/excel/${formularioId}`,
      "reporte-evaluacion-curso.xlsx"
    );
  };

  const handleDownloadDocenteExcel = (formularioId: string) => {
    downloadExcelReporte(
      `reportes/docentes/excel/${formularioId}`,
      "reporte-evaluacion-docente.xlsx"
    );
  };

  const query = useQuery<string[]>({
    queryKey: ["docentes-encuesta"],
    queryFn: fetchDocentesEncuesta,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

  return {
    pdfUrl,
    setPdfUrl,
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    handleDownloadIndividual,
    handlePreviewIndividual,
    handleDownloadMesaEvaluacion,
    handlePreviewMesaEvaluacion,
    handleDownloadCurso,
    handlePreviewCurso,
    handleDownloadCursoExcel,
    handleDownloadDocenteExcel,
    query,
  };
};
