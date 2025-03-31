/* eslint-disable @typescript-eslint/no-explicit-any */
import { useCallback, useEffect, useState } from "react";
import {
  fetchFormularios,
  deleteFormulario,
  createFormulario,
  fetchDetailsFormulario,
  updateFormulario,
} from "@/src/app/services/formularioServices";
import { Formulario } from "@/src/app/types/Formulario";
import { toast } from "sonner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export const useFormularios = (
  shouldRefresh: boolean,
  formularioId?: number,
  onFormularioChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [formularios, setFormularios] = useState<Formulario[]>([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [creado_por, setCreadoPor] = useState("");
  const [estado, setEstado] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadFormularios = useCallback(async () => {
    try {
      const formulariosData = await fetchFormularios();
      setFormularios(formulariosData);
    } catch (error) {
      console.error(error);
      toast.error("No se pudieron cargar los formularios");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (formularioId) {
      setLoading(true);
      const fetchDetails = async () => {
        try {
          if (formularioId) {
            const formulario = await fetchDetailsFormulario(formularioId);
            setNombre(formulario.nombre);
            setDescripcion(formulario.descripcion);
            setCreadoPor(formulario.creado_por);
            setEstado(formulario.estado);
          } else {
            setNombre("");
            setDescripcion("");
            setCreadoPor("");
            setEstado(1);
          }
        } catch (error: any) {
          console.error(error);
          toast.error(
            error.message || "Error al cargar los detalles del formulario"
          );
        } finally {
          setLoading(false);
        }
      };
      if (formularioId) fetchDetails();
    } else {
      setNombre("");
      setDescripcion("");
      setCreadoPor("");
      setEstado(1);
    }
  }, [formularioId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (formularioId) {
        await updateFormulario(
          formularioId,
          nombre,
          descripcion,
          creado_por,
          estado
        );
        toast.success("Formulario actualizado correctamente");
      } else {
        await createFormulario(nombre, descripcion, creado_por, estado);
        toast.success("Formulario creado correctamente");
      }
      if (onSubmitSuccess) onSubmitSuccess();

      setNombre("");
      setDescripcion("");
      setCreadoPor("");
      setEstado(1);
    } catch (error: any) {
      console.error(error);
      toast.error(
        error.message || "Error al cargar los detalles del formulario"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (onFormularioChange) onFormularioChange();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  const handleDelete = async (id: number) => {
    const MySwal = withReactContent(Swal);
    MySwal.fire({
      title: "¿Estás seguro de inactivar este formulario?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, inactivar",
      cancelButtonText: "Cancelar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteFormulario(id);
          setFormularios((prev) =>
            prev.map((formulario) =>
              formulario.id === id ? { ...formulario, estado: 0 } : formulario
            )
          );
          toast.warning("Formulario inactivado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo inactivar el formulario");
        }
      }
    });
  };

  useEffect(() => {
    loadFormularios();
  }, [loadFormularios, shouldRefresh]);

  return {
    formularios,
    loading,
    handleDelete,
    nombre,
    setNombre,
    descripcion,
    setDescripcion,
    creado_por,
    setCreadoPor,
    estado,
    setEstado,
    handleCancel,
    handleSubmit,
  };
};
