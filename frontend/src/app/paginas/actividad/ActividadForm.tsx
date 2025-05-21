"use client";
import { useActividadForm } from "../../hooks/Actividad/useActividadForm";
import { Eye } from "lucide-react";
import { ActividadFormProps } from "../../types/Actividad";
import { ACTIVIDADES, ACTIVIDADES_ESTADOS } from "../../constants/actividades";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "@/src/app/lib/daysConfig";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

export default function ActividadForm({
  actividadId,
  onActividadChange,
  onSubmitSuccess,
}: ActividadFormProps) {
  const {
    descripcion,
    error,
    estado,
    evidencia_enlace,
    evidencia_imagenUrl,
    fecha,
    handleCancel,
    handleSubmit,
    nombre_empleado,
    observaciones,
    pdfUrl,
    responsable_supervision,
    setDescripcion,
    setEvidenciaEnlace,
    setEvidenciaImagen,
    setFecha,
    setNombreEmpleado,
    setObservaciones,
    setTipoActividad,
    setEstado,
    setPdf,
    setResponsableSupervision,
    loading,
    tipo_actividad,
  } = useActividadForm(actividadId, onActividadChange, onSubmitSuccess);

  return (
    <div className="w-full">
      {error && (
        <div className="text-red-600 font-medium mb-4">
          Error al cargar la actividad
        </div>
      )}
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Nombre del Empleado */}
          <div>
            <label htmlFor="nombre_empleado" className="form-label">
              Nombre del Empleado
            </label>
            <input
              type="text"
              id="nombre_empleado"
              value={nombre_empleado}
              onChange={(e) => setNombreEmpleado(e.target.value)}
              required
              className="form-input"
            />
          </div>

          {/* Responsable de Supervisión */}
          <div>
            <label htmlFor="responsable_supervision" className="form-label">
              Responsable de Supervisión
            </label>
            <input
              type="text"
              id="responsable_supervision"
              value={responsable_supervision}
              onChange={(e) => setResponsableSupervision(e.target.value)}
              required
              className="form-input"
            />
          </div>

          {/* Fecha */}
          <div>
            <label htmlFor="fecha" className="form-label">
              Fecha
            </label>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DemoContainer components={["DatePicker"]}>
                <DatePicker
                  value={fecha ? dayjs(fecha, "YYYY-MM-DD") : null}
                  onChange={(newValue) =>
                    setFecha(newValue ? newValue.format("YYYY-MM-DD") : "")
                  }
                  disabled={loading}
                />
              </DemoContainer>
            </LocalizationProvider>
          </div>

          {/* Tipo de Actividad */}
          <div>
            <label htmlFor="tipo_actividad" className="form-label">
              Tipo de Actividad
            </label>
            <select
              value={tipo_actividad}
              onChange={(e) => setTipoActividad(e.target.value)}
              required
              className="form-input"
            >
              <option value="">Seleccione un tipo de actividad</option>
              {Object.entries(ACTIVIDADES).map(([key, value]) => (
                <option key={key} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          {/* Estado */}
          <div>
            <label htmlFor="estado" className="form-label">
              Estado
            </label>
            <select
              id="estado"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              required
              className="form-input"
            >
              <option value="">Seleccione un estado de la actividad</option>
              {Object.entries(ACTIVIDADES_ESTADOS).map(([key, value]) => (
                <option key={key} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </div>

          {/* Observaciones */}
          <div>
            <label htmlFor="observaciones" className="form-label">
              Observaciones
            </label>
            <input
              type="text"
              id="observaciones"
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Evidencia Enlace */}
          <div>
            <label htmlFor="evidencia_enlace" className="form-label">
              Evidencia Enlace
            </label>
            <input
              type="text"
              id="evidencia_enlace"
              value={evidencia_enlace}
              onChange={(e) => setEvidenciaEnlace(e.target.value)}
              className="form-input"
            />
          </div>

          {/* Evidencia Imagen */}
          <div>
            <label htmlFor="evidencia_imagen" className="form-label">
              Evidencia Imagen
            </label>
            <input
              type="file"
              id="evidencia_imagen"
              accept="image/*"
              onChange={(e) =>
                setEvidenciaImagen(e.target.files ? e.target.files[0] : null)
              }
              className="form-input"
            />
            {evidencia_imagenUrl && (
              <a
                href={evidencia_imagenUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-500 hover:underline"
              >
                <Eye size={20} />
              </a>
            )}
          </div>

          {/* PDF */}
          <div>
            <label htmlFor="pdf" className="form-label">
              PDF
            </label>
            <input
              type="file"
              id="pdf"
              accept="application/pdf"
              onChange={(e) =>
                setPdf(e.target.files ? e.target.files[0] : null)
              }
              className="form-input"
            />
            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-500 hover:underline"
              >
                <Eye size={20} />
              </a>
            )}
          </div>

          {/* Descripción - ocupa las 3 columnas */}
          <div className="md:col-span-3">
            <label htmlFor="descripcion" className="form-label">
              Descripción
            </label>
            <textarea
              id="descripcion"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
              className="form-input"
              rows={4}
            />
          </div>
        </div>

        {/* Botones */}
        <div className="mt-6 flex justify-end gap-4">
          <button
            type="button"
            onClick={handleCancel}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
}
