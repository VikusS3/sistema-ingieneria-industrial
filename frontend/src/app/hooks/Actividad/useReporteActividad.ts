import Swal from "sweetalert2";
import { downloadPDF } from "@/src/app/lib/axiosConfig";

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
      console.error(error);
      Swal.fire({
        title: "Error",
        text: "No se pudo descargar la ficha de evidencia",
        icon: "error",
        confirmButtonText: "Entendido",
      });
    }
  };

  return {
    handleDownloadFichaEvidencia,
  };
}
