import { useEffect, useState } from "react";
import { fetchUsuarios, deleteUsuario } from "@/app/services/usuarioServices";

import { Usuario } from "@/app/types";
import { toast } from "sonner";

export const useUsuarios = (
  shouldRefresh: boolean,
  onUsuarioChange: (id?: number) => void
) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsuarios();
  }, [shouldRefresh]);

  const loadUsuarios = async () => {
    try {
      const usuarioData = await fetchUsuarios();
      setUsuarios(usuarioData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los usuarios");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este usuario?")) {
      try {
        await deleteUsuario(id);
        setUsuarios((prev) =>
          prev.filter((usuario) => usuario.id_usuario !== id)
        );
        toast.success("Usuario eliminado correctamente");
        onUsuarioChange();
      } catch (error) {
        console.error(error);
      }
    }
  };

  return { usuarios, loading, handleDelete };
};
