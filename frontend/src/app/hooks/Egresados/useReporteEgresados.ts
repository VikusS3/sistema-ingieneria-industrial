import { useState } from "react";
import { downloadPDF, fetchPDFPreview } from "@/src/app/lib/axiosConfig";
import dynamic from "next/dynamic";

export default function useReporteEgresados() {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const handleDownloadEgresadosPorProgramaSemestre = (
    cod_maestria: string,
    cod_sem_ult_mat: string
  ) => {
    downloadPDF(
      `reporte/alumnos-egresados/${cod_maestria}/${cod_sem_ult_mat}`,
      `reporte-alumnos-egresados-${cod_maestria}-${cod_sem_ult_mat}.pdf`
    );
  };
  //funcion para pasarle el endpoint correcto a la funcion de descarga
  const handlePreviewEgresadosPorProgramaSemestre = async (
    cod_maestria: string,
    cod_sem_ult_mat: string
  ) => {
    const result = await fetchPDFPreview(
      `reporte/alumnos-egresados/${cod_maestria}/${cod_sem_ult_mat}`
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
    setPdfUrl,
    handlePreviewEgresadosPorProgramaSemestre,
    handleDownloadEgresadosPorProgramaSemestre,
  };
}
