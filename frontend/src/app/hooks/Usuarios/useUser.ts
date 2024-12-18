import { useEffect, useState } from "react";
import {
  fetchUsuarios,
  deleteUsuario,
} from "@/src/app/services/usuarioServices";

import { Usuario } from "@/src/app/types";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useUsuarios = (
  shouldRefresh: boolean
  // onUsuarioChange: (id?: number) => void
) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const MySwal = withReactContent(Swal);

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
    MySwal.fire({
      title: "¿Estás seguro de eliminar este usuario?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteUsuario(id);
          setUsuarios((prev) =>
            prev.filter((usuario) => usuario.id_usuario !== id)
          );
          toast.warning("Usuario eliminado correctamente");
          loadUsuarios();
        } catch (error) {
          console.error(error);
          toast.error("No se pudo eliminar el usuario");
        }
      }
    });
  };

  return { usuarios, loading, handleDelete };
};
