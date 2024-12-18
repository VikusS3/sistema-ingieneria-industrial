// frontend/app/hooks/useAulas.ts
import { useEffect, useState } from "react";
import { Programa } from "@/src/app/types";
import {
  deletePrograma,
  fetchProgramas,
} from "@/src/app/services/programasServices";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useProgramas = (
  shouldRefresh: boolean
  // onAulaChange: (id?: number) => void
) => {
  const [programas, setProgramas] = useState<Programa[]>([]);
  const [loading, setLoading] = useState(true);
  const MySwal = withReactContent(Swal);

  useEffect(() => {
    loadProgramas();
  }, [shouldRefresh]);

  const loadProgramas = async () => {
    try {
      const programaData = await fetchProgramas();
      setProgramas(programaData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los programas");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    MySwal.fire({
      title: "¿Estás seguro de eliminar este programa?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deletePrograma(id);
          setProgramas((prev) =>
            prev.filter((programa) => programa.id_programa !== id)
          );
          toast.warning("Programa eliminado correctamente");
          loadProgramas();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el programa");
        }
      }
    });
  };

  return { programas, loading, handleDelete };
};
