// useReporteAlumnosCurso.ts (un custom hook)
import { useState } from "react";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import dynamic from "next/dynamic";

interface Filters {
  cod_maestria?: string;
  cod_seccion?: string;
  cod_semestre?: string;
  num_ciclo_ano_asig?: string;
  cod_asignatura?: string;
  cod_alumno?: string;
}

export const useReporteAlumnosCurso = (filters: Filters | null = null) => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );
  // Función para descargar el PDF
  const handleDownload = () => {
    // Pasamos los filtros a la URL cuando descargamos el PDF
    downloadPDF(
      `alumnos-mat-alumnos-por-curso?cod_maestria=${filters?.cod_maestria}&cod_seccion=${filters?.cod_seccion}&cod_semestre=${filters?.cod_semestre}&num_ciclo_ano_asig=${filters?.num_ciclo_ano_asig}&cod_asignatura=${filters?.cod_asignatura}`,
      `reporte-alumnos-por-curso-${filters?.cod_asignatura}.pdf`
    );
  };

  // Función para previsualizar el PDF
  const handlePreview = async () => {
    // Pasamos los filtros a la URL cuando previsualizamos el PDF
    const result = await fetchPDFPreview(
      `alumnos-mat-alumnos-por-curso?cod_maestria=${filters?.cod_maestria}&cod_seccion=${filters?.cod_seccion}&cod_semestre=${filters?.cod_semestre}&num_ciclo_ano_asig=${filters?.num_ciclo_ano_asig}&cod_asignatura=${filters?.cod_asignatura}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadAlumnosPorProgramaYCiclo = () => {
    downloadPDF(
      `alumnos-mat-alumnos-por-programa-y-ciclo-pdf?cod_maestria=${filters?.cod_maestria}&num_ciclo_ano_asig=${filters?.num_ciclo_ano_asig}`,
      `reporte-alumnos-por-programa-y-ciclo-${filters?.cod_maestria}-${filters?.num_ciclo_ano_asig}.pdf`
    );
  };

  const handlePreviewAlumnosPorProgramaYCiclo = async () => {
    const result = await fetchPDFPreview(
      `alumnos-mat-alumnos-por-programa-y-ciclo-pdf?cod_maestria=${filters?.cod_maestria}&num_ciclo_ano_asig=${filters?.num_ciclo_ano_asig}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadFichaAlumnoCursos = (cod_alumno: string) => {
    downloadPDF(
      `alumnos-cursos-pdf?cod_alumno=${cod_alumno}`,
      `reporte-alumnos-cursos-${cod_alumno}.pdf`
    );
  };

  const handlePreviewFichaAlumnoCursos = async (cod_alumno: string) => {
    const result = await fetchPDFPreview(
      `alumnos-cursos-pdf?cod_alumno=${cod_alumno}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadAlumnosPorProgramaYCursos = (cod_maestria: string) => {
    downloadPDF(
      `alumnos-mat-alumnos-por-programa-y-cursos-pdf?cod_maestria=${cod_maestria}`,
      `reporte-alumnos-por-programa-y-cursos-${cod_maestria}.pdf`
    );
  };

  const handlePreviewAlumnosPorProgramaYCursos = async (
    cod_maestria: string
  ) => {
    const result = await fetchPDFPreview(
      `alumnos-mat-alumnos-por-programa-y-cursos-pdf?cod_maestria=${cod_maestria}`
    );
    if (typeof result === "string") {
      setPdfUrl(result);
    } else {
      console.error("Failed to fetch PDF preview:", result);
      setPdfUrl(null);
    }
  };

  const handleDownloadTotalAlumnosMatPorEspecialidad = (
    cod_semestre: string
  ) => {
    downloadPDF(
      `alumnos-mat-total-alumnos-por-especialidad-pdf?cod_semestre=${cod_semestre}`,
      `reporte-total-alumnos-por-especialidad-${cod_semestre}.pdf`
    );
  };

  const handlePreviewTotalAlumnosMatPorEspecialidad = async (
    cod_semestre: string
  ) => {
    const result = await fetchPDFPreview(
      `alumnos-mat-total-alumnos-por-especialidad-pdf?cod_semestre=${cod_semestre}`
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
    handleDownloadAlumnosPorProgramaYCiclo,
    handlePreviewAlumnosPorProgramaYCiclo,
    handleDownloadFichaAlumnoCursos,
    handlePreviewFichaAlumnoCursos,
    handleDownloadAlumnosPorProgramaYCursos,
    handlePreviewAlumnosPorProgramaYCursos,
    handleDownloadTotalAlumnosMatPorEspecialidad,
    handlePreviewTotalAlumnosMatPorEspecialidad,
    setPdfUrl,
    PdfViewerComponent,
  };
};
