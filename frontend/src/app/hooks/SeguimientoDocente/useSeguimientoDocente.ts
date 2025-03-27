import { useState, useEffect } from "react";
import { SeguimientoDocente } from "@/src/app/types/SeguimientoDocenteType";
import {
  getAllSeguimientos,
  createSeguimiento,
  updateClase,
  updateRegistroSeguimiento,
  deleteSeguimiento,
} from "@/src/app/services/seguimientoDocente";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { downloadPDF } from "../../lib/axiosConfig";
import { toast } from "sonner";

export const useSeguimientoDocente = () => {
  const [seguimientos, setSeguimientos] = useState<SeguimientoDocente[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const MySwal = withReactContent(Swal);

  // Obtener todos los seguimientos
  const fetchSeguimientos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllSeguimientos();
      setSeguimientos(data);
    } catch (error) {
      setError("Error al obtener los seguimientos.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Crear seguimiento y reflejarlo inmediatamente
  const addSeguimiento = async (id_docente: number, id_curso: number) => {
    setLoading(true);
    setError(null);
    try {
      await createSeguimiento(id_docente, id_curso);
      await fetchSeguimientos(); // 🔥 Recargar la lista completa para evitar datos incompletos
      MySwal.fire({
        title: "¡Creado!",
        text: "El seguimiento ha sido creado correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });
    } catch (error) {
      setError("Error al crear el seguimiento.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Editar una clase y reflejar cambios inmediatamente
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
    // setLoading(true);
    setError(null);

    // Clonar el estado actual para edición instantánea
    const prevSeguimientos = structuredClone(seguimientos);
    const updatedSeguimientos = prevSeguimientos.map((seg) =>
      seg.id_seguimiento === id
        ? {
            ...seg,
            clases: {
              ...seg.clases,
              [numero_clase]: { ...seg.clases[numero_clase], ...data },
            },
          }
        : seg
    );
    setSeguimientos(updatedSeguimientos); // 🚀 Reflejar cambios en UI inmediatamente
    try {
      await updateClase(id, numero_clase, data); // 🔥 Enviar cambios al backend
    } catch (error) {
      setError("Error al actualizar la clase.");
      console.error(error);
      setSeguimientos(prevSeguimientos); // ❌ Revertir cambios si hay error
    } finally {
      // setLoading(false);
    }
  };

  const editRegistro = async (
    id: number,
    data: Partial<SeguimientoDocente>
  ) => {
    setLoading(true);
    setError(null);
    try {
      await updateRegistroSeguimiento(id, data);
      await fetchSeguimientos(); // 🔥 Recargar la lista completa para evitar datos incompletos
      MySwal.fire({
        title: "¡Actualizado!",
        text: "El seguimiento ha sido actualizado correctamente.",
        icon: "success",
        confirmButtonText: "Aceptar",
      });
    } catch (error) {
      setError("Error al actualizar el seguimiento.");
      console.error(error);
    }
    setLoading(false);
  };

  // Eliminar un seguimiento y actualizar UI inmediatamente
  const deleteSeguimientoRegistro = async (id: number) => {
    setLoading(true);
    setError(null);
    const result = await MySwal.fire({
      title: "¿Estás seguro?",
      text: "No podrás revertir esta acción",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (result.isConfirmed) {
      try {
        await deleteSeguimiento(id);
        setSeguimientos((prev) =>
          prev.filter((seg) => seg.id_seguimiento !== id)
        );
        MySwal.fire({
          title: "¡Eliminado!",
          text: "El seguimiento ha sido eliminado correctamente.",
          icon: "success",
          confirmButtonText: "Aceptar",
        });
      } catch (error) {
        setError("Error al eliminar el seguimiento.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  };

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

  useEffect(() => {
    fetchSeguimientos();
  }, []);

  return {
    loading,
    error,
    seguimientos,
    fetchSeguimientos,
    addSeguimiento,
    editRegistro,
    editClase,
    deleteSeguimientoRegistro,
    handleDownLoadSeguimientoDocentePdf,
  };
};
