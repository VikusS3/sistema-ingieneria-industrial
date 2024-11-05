import { useEffect, useState } from "react";
import { fetchAulas, deleteAula } from "@/app/services/aulaServices";
import { Aula } from "@/app/types";
import { toast } from "sonner";
import pusher from "@/app/lib/pusherConfig";

export const useAulas = (
  shouldRefresh: boolean,
  onAulaChange: (id?: number) => void
) => {
  const [aulas, setAulas] = useState<Aula[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAulas(); // Cargar las aulas cuando el componente se monta o shouldRefresh cambia

    // const channel = pusher.subscribe("aula-channel");

    // channel.bind("AulaUpdated", (data) => {
    //   // Manejar el evento AulaUpdated
    //   const updatedAula = data.aula; // Suponiendo que el evento envía el aula actualizada
    //   setAulas((prev) =>
    //     prev.map((aula) =>
    //       aula.id_aula === updatedAula.id_aula ? updatedAula : aula
    //     )
    //   );
    //   toast.success("Aula actualizada en tiempo real");
    // });

    // return () => {
    //   channel.unbind_all(); // Limpiar los bindings al desmontar
    //   pusher.unsubscribe("aula-channel"); // Desuscribirse del canal
    // };
  }, [shouldRefresh]); // Se vuelve a ejecutar cuando shouldRefresh cambia

  const loadAulas = async () => {
    try {
      const aulasData = await fetchAulas();
      setAulas(aulasData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar las aulas");
    } finally {
      setLoading(false); // Ocultar el loading al finalizar
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este aula?")) {
      try {
        await deleteAula(id);
        setAulas((prev) => prev.filter((aula) => aula.id_aula !== id)); // Filtrar el aula eliminada
        toast.success("Aula eliminada correctamente");
        onAulaChange(); // Ejecutar la función onAulaChange si se proporciona
      } catch (error) {
        console.error(error);
        toast.error("No se pudo eliminar el aula");
      }
    }
  };

  return { aulas, loading, handleDelete };
};
