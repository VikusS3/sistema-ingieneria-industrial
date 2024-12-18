import { useState, useEffect, useCallback } from "react";
import { fetchSustentacionAll } from "@/src/app/services/sustentacionesServices";
import { Sustentaciones } from "@/src/app/types";

import { toast } from "sonner";

export const useSustentacionesPublic = (
  shouldRefresh: boolean
  // onSustentacionChange: (id?: number) => void
) => {
  const [sustentaciones, setSustentaciones] = useState<Sustentaciones[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSustentaciones = useCallback(async () => {
    try {
      const sustentacionesData = await fetchSustentacionAll();
      setSustentaciones(sustentacionesData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las sustentaciones");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSustentaciones();
  }, [shouldRefresh, loadSustentaciones]);

  return {
    sustentaciones,
    loading,
  };
};
