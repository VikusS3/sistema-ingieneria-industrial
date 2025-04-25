import { useEffect, useState } from "react";
import {
  createActividad,
  createActividadWithoutPdfOrImage,
  fetchActividad,
  updateActividad,
} from "../../services/actividadServices";
import { toast } from "sonner";
import { useActividad } from "./useActividad";

export const useActividadForm = (
  actividadId?: number,
  onActividadChange?: (id?: number) => void,
  onSubmitSuccess?: () => void
) => {
  const [nombre_empleado, setNombreEmpleado] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fecha, setFecha] = useState("");
  const [pdf, setPdf] = useState<File | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [evidencia_imagen, setEvidenciaImagen] = useState<File | null>(null);
  const [evidencia_imagenUrl, setEvidenciaImagenUrl] = useState<string | null>(
    null
  );
  const [evidencia_enlace, setEvidenciaEnlace] = useState("");
  const [tipo_actividad, setTipoActividad] = useState("");
  const [estado, setEstado] = useState("");
  const [responsable_supervision, setResponsableSupervision] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const { refetchActividades } = useActividad();

  const resetForm = () => {
    setNombreEmpleado("");
    setDescripcion("");
    setFecha("");
    setPdf(null);
    setEvidenciaImagen(null);
    setEvidenciaEnlace("");
    setTipoActividad("");
    setEstado("");
    setResponsableSupervision("");
    setObservaciones("");
  };

  useEffect(() => {
    if (!actividadId) return;

    setLoading(true);
    const fetchDetails = async () => {
      try {
        const actividadData = await fetchActividad(actividadId);
        setNombreEmpleado(actividadData.nombre_empleado);
        setDescripcion(actividadData.descripcion);
        setFecha(actividadData.fecha_actividad);
        setPdfUrl(actividadData.pdf_url);
        setEvidenciaImagenUrl(actividadData.imagen_url);
        setEvidenciaEnlace(actividadData.evidencia_enlace);
        setTipoActividad(actividadData.tipo_actividad);
        setEstado(actividadData.estado);
        setResponsableSupervision(actividadData.responsable_supervision);
        setObservaciones(actividadData.observaciones);
      } catch (error) {
        console.error(error);
        setError(true);
        toast.error("No se pudo cargar la actividad");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [actividadId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nombre_empleado", nombre_empleado);
    formData.append("descripcion", descripcion);
    formData.append("fecha_actividad", fecha);
    formData.append("evidencia_pdf", pdf as Blob);
    formData.append("evidencia_imagen", evidencia_imagen as Blob);
    formData.append("evidencia_enlace", evidencia_enlace);
    formData.append("tipo_actividad", tipo_actividad);
    formData.append("estado", estado);
    formData.append("responsable_supervision", responsable_supervision);
    formData.append("observaciones", observaciones);

    if (pdf) formData.append("evidencia_pdf", pdf as Blob);
    if (evidencia_imagen)
      formData.append("evidencia_imagen", evidencia_imagen as Blob);

    try {
      setLoading(true);
      if (actividadId) {
        await updateActividad(actividadId, formData);
        refetchActividades();
        toast.success("Actividad actualizada correctamente");
      } else {
        if (evidencia_imagen || pdf) {
          await createActividad(formData);
          refetchActividades();
        } else {
          await createActividadWithoutPdfOrImage(formData);
          refetchActividades();
        }
        toast.success("Actividad creada correctamente");
        resetForm();
      }
      if (onSubmitSuccess) onSubmitSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Error al guardar la actividad");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    onActividadChange?.();
    if (onSubmitSuccess) onSubmitSuccess();
  };

  return {
    nombre_empleado,
    descripcion,
    fecha,
    pdf,
    pdfUrl,
    evidencia_imagen,
    evidencia_imagenUrl,
    evidencia_enlace,
    tipo_actividad,
    estado,
    responsable_supervision,
    observaciones,
    loading,
    error,
    setNombreEmpleado,
    setDescripcion,
    setFecha,
    setPdf,
    setEvidenciaImagen,
    setEvidenciaEnlace,
    setTipoActividad,
    setEstado,
    setResponsableSupervision,
    setObservaciones,
    handleSubmit,
    handleCancel,
  };
};
