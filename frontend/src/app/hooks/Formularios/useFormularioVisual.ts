import { useCallback, useEffect, useState } from "react";
import { fetchFormulariosActivos } from "@/src/app/services/formularioServices";
import { Formulario } from "@/src/app/types";
import { toast } from "sonner";

export const useFormulariosVisual = () => {
  const [formularios, setFormularios] = useState<Formulario[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFormulariosActivos = useCallback(async () => {
    try {
      const formulariosData = await fetchFormulariosActivos();
      setFormularios(formulariosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los formularios");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFormulariosActivos();
  }, [loadFormulariosActivos]);

  return { formularios, loading };
};
