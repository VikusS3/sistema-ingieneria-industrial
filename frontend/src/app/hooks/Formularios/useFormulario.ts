/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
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
import { useQuery } from "@tanstack/react-query";
import withReactContent from "sweetalert2-react-content";

export const useFormularios = (
  shouldRefresh: boolean,
  formularioId?: number,
  onFormularioChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [creado_por, setCreadoPor] = useState("");
  const [estado, setEstado] = useState(0);

  const query = useQuery<Formulario[]>({
    queryKey: ["formularios"],
    queryFn: fetchFormularios,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (formularioId) {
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
    try {
      if (formularioId) {
        await updateFormulario(
          formularioId,
          nombre,
          descripcion,
          creado_por,
          estado
        );
        query.refetch();
        toast.success("Formulario actualizado correctamente");
      } else {
        await createFormulario(nombre, descripcion, creado_por, estado);
        query.refetch();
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
          query.refetch();
          toast.warning("Formulario inactivado correctamente");
        } catch (error) {
          console.error(error);
          toast.error("No se pudo inactivar el formulario");
        }
      }
    });
  };

  return {
    formularios: query.data || [],
    loading: query.isLoading,
    error: query.error,
    refetchFormularios: query.refetch,
    isFetching: query.isFetching,
    isError: query.isError,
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
