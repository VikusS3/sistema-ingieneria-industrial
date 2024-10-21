import { useEffect, useState } from "react";
import { fetchDocentes, deleteDocente } from "@/app/services/docenteService";
import { Docente } from "@/app/types";
import { toast } from "sonner";

export const useDocentes = (
  shouldRefresh: boolean,
  onDocenteChange: (id?: number) => void
) => {
  const [docentes, setDocentes] = useState<Docente[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDocentes();
  }, [shouldRefresh]);

  const loadDocentes = async () => {
    try {
      const docentesData = await fetchDocentes();
      setDocentes(docentesData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los docentes");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este docente?")) {
      try {
        await deleteDocente(id);
        setDocentes((prev) =>
          prev.filter((docente) => docente.id_docente !== id)
        );
        toast.success("Docente eliminado correctamente");
        onDocenteChange();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return { docentes, loading, handleDelete };
};
