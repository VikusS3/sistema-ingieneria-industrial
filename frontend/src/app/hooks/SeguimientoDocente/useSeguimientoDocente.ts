import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAllSeguimientos,
  createSeguimiento,
  updateClase,
  updateRegistroSeguimiento,
  deleteSeguimiento,
} from "@/src/app/services/seguimientoDocente";
import { SeguimientoDocente } from "@/src/app/types/SeguimientoDocenteType";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { downloadPDF } from "../../lib/axiosConfig";
import { toast } from "sonner";

export const useSeguimientoDocente = () => {
  const queryClient = useQueryClient();
  const MySwal = withReactContent(Swal);

  // ✅ Obtener todos los seguimientos
  const {
    data: seguimientos = [],
    isLoading,
    isError,
    error,
  } = useQuery<SeguimientoDocente[], Error>({
    queryKey: ["seguimientos"],
    queryFn: getAllSeguimientos,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  // ✅ Crear seguimiento
  const { mutateAsync: addSeguimiento } = useMutation({
    mutationFn: ({
      id_docente,
      id_curso,
    }: {
      id_docente: number;
      id_curso: number;
    }) => createSeguimiento(id_docente, id_curso),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seguimientos"] });
      MySwal.fire({
        title: "¡Creado!",
        text: "El seguimiento ha sido creado correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });
    },
    onError: () => {
      toast.error("Error al crear el seguimiento.");
    },
  });

  // ✅ Editar una clase
  const editClase = async (
    id: number,
    numero_clase: number,
    data: Partial<{
      asistencia: boolean;
      material_subido: boolean;
      clase_grabada: boolean;
      observaciones: string | undefined;
    }>
  ) => {
    try {
      await updateClase(id, numero_clase, data);
      queryClient.invalidateQueries({ queryKey: ["seguimientos"] });
    } catch (error) {
      console.error("Error al actualizar la clase:", error);
      toast.error("Error al actualizar la clase.");
    }
  };

  // ✅ Editar seguimiento completo
  const { mutateAsync: editRegistro } = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<SeguimientoDocente>;
    }) => updateRegistroSeguimiento(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seguimientos"] });
      MySwal.fire({
        title: "¡Actualizado!",
        text: "El seguimiento ha sido actualizado correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });
    },
    onError: () => {
      toast.error("Error al actualizar el seguimiento.");
    },
  });

  // ✅ Eliminar seguimiento
  const { mutateAsync: deleteSeguimientoRegistro } = useMutation({
    mutationFn: (id: number) => deleteSeguimiento(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seguimientos"] });
      MySwal.fire({
        title: "¡Eliminado!",
        text: "El seguimiento ha sido eliminado correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });
    },
    onError: () => {
      toast.error("Error al eliminar el seguimiento.");
    },
  });

  const handleDeleteConfirm = async (id: number) => {
    const result = await MySwal.fire({
      title: "¿Estás seguro?",
      text: "No podrás revertir esta acción",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      await deleteSeguimientoRegistro(id);
    }
  };

  // ✅ Descargar PDF
  const handleDownLoadSeguimientoDocentePdf = async (
    id: number,
    nombre: string
  ) => {
    try {
      downloadPDF(
        `reporte/seguimiento-docente/${id}`,
        `seguimiento-docente-${nombre}.pdf`
      );
    } catch (error) {
      console.error(error);
      toast.error("No se pudo descargar la ficha técnica");
    }
  };

  return {
    seguimientos,
    isLoading,
    isError,
    error,
    addSeguimiento: (id_docente: number, id_curso: number) =>
      addSeguimiento({ id_docente, id_curso }),
    editClase,
    editRegistro: (id: number, data: Partial<SeguimientoDocente>) =>
      editRegistro({ id, data }),
    deleteSeguimientoRegistro: handleDeleteConfirm,
    handleDownLoadSeguimientoDocentePdf,
  };
};
