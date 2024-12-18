import { useCallback, useEffect, useState } from "react";
import {
  fetchMesaDeAyuda,
  deleteMesaDeAyuda,
} from "@/src/app/services/mesaAyudaServices";
import { MesaDeAyuda } from "@/src/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { downloadPDF } from "@/src/app/lib/axiosConfig";

export const useMesaAyuda = (
  shouldRefresh: boolean
  // onMesaAyudaChange: (id?: number) => void
) => {
  const [mesaAyuda, setMesaAyuda] = useState<MesaDeAyuda[]>([]);
  const [loading, setLoading] = useState(true);

  //const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const MySwal = withReactContent(Swal);

  const loadMesaAyuda = useCallback(async () => {
    try {
      const mesaAyudaData = await fetchMesaDeAyuda();
      setMesaAyuda(mesaAyudaData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMesaAyuda();
  }, [shouldRefresh, loadMesaAyuda]);

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este registro?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, inactivar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteMesaDeAyuda(id);
          setMesaAyuda((prev) =>
            prev.filter((mesaAyuda) => mesaAyuda.id_mesa_de_ayuda !== id)
          );
          toast.warning("Registro inactivado correctamente");
          loadMesaAyuda();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo realizar la acción");
        }
      }
    });
  };

  //! se le pasa el nombre y apellido del docente para descargar la ficha técnica
  const handleDownloadFichaTecnica = async (nombres_apellidos: string) => {
    try {
      downloadPDF(
        `reporte-mesa-ft/ficha-tecnica/${nombres_apellidos}`,
        `ficha-tecnica-${nombres_apellidos}.pdf`
      );
    } catch (error) {
      console.error(error);
      toast.error("No se pudo descargar la ficha técnica");
    }
  };

  return {
    mesaAyuda,
    loading,
    handleDelete,
    handleDownloadFichaTecnica,
  };
};
