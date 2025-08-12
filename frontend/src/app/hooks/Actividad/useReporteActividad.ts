/* eslint-disable @typescript-eslint/no-unused-vars */
import { downloadPDF } from "@/src/app/lib/axiosConfig";
import { toast } from "sonner";

export default function useReporteActividad() {
  const handleDownloadFichaEvidencia = async (
    id: number,
    nombre: string,
    fecha: string
  ) => {
    try {
      downloadPDF(
        `reporte/evidencia-actividad/${id}`,
        `ficha-evidencia-${nombre}-${fecha}.pdf`
      );
    } catch (error) {
      toast.error("No se pudo descargar la ficha de evidencia");
    }
  };

  return {
    handleDownloadFichaEvidencia,
  };
}
