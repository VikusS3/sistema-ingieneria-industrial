import {
  fetchMesaDeAyuda,
  deleteMesaDeAyuda,
} from "@/src/app/services/mesaAyudaServices";
import { MesaDeAyuda } from "../../types/MesaDeAyuda";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useQuery } from "@tanstack/react-query";
import { downloadPDF } from "@/src/app/lib/axiosConfig";

export const useMesaAyuda = () => {
  const MySwal = withReactContent(Swal);

  const query = useQuery<MesaDeAyuda[]>({
    queryKey: ["mesaAyuda"],
    queryFn: fetchMesaDeAyuda,
    staleTime: 1000 * 60 * 5, // Los datos son "fresh" por 5 minutos
    refetchOnWindowFocus: false, // No refetch al regresar al navegador
  });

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
          query.refetch();
          toast.warning("Registro inactivado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo realizar la acción");
        }
      }
    });
  };

  //! se le pasa el nombre y apellido del alumno para descargar la ficha técnica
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
    mesaAyuda: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchMesaAyuda: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
    handleDelete,
    deleteLoading: query.isLoading,
    handleDownloadFichaTecnica,
  };
};
