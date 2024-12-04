import { useState } from "react";
import { handleMarcacion } from "@/app/services/horarioServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useMarcacion = () => {
  const [loading, setLoading] = useState(false);
  const MySwal = withReactContent(Swal);

  const marcarCurso = async (horarioId: string, estado: string) => {
    setLoading(true);
    try {
      await handleMarcacion(horarioId, estado);
      toast.success(`Curso marcado como ${estado}`);
    } catch (error) {
      console.error(error);
      toast.error("No se pudo marcar el curso");
    } finally {
      setLoading(false);
    }
  };
  const confirmarMarcacion = async (horarioId: string, estado: string) => {
    const result = await MySwal.fire({
      title: "¿Estás seguro?",
      text: `¿Quieres marcar el curso como ${estado}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, marcar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      marcarCurso(horarioId, estado);
    }
  };

  return {
    confirmarMarcacion,
    marcarCurso,
    loading,
  };
};
