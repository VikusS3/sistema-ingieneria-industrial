"use client";
import { useActividadForm } from "../../hooks/Actividad/useActividadForm";
import { Eye } from "lucide-react";
import { ActividadFormProps } from "../../types";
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {/* Nombre del Empleado */}
          <div>
            <label
              htmlFor="nombre_empleado"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Nombre del Empleado
            </label>
            <input
              type="text"
              id="nombre_empleado"
              name="nombre_empleado"
              value={nombre_empleado}
              onChange={(e) => setNombreEmpleado(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Responsable de Supervisión */}
          <div>
            <label
              htmlFor="responsable_supervision"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Responsable de Supervisión
            </label>
            <input
              type="text"
              id="responsable_supervision"
              name="responsable_supervision"
              value={responsable_supervision}
              onChange={(e) => setResponsableSupervision(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Fecha */}
          <div>
            <label
              htmlFor="fecha"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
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
            <label
              htmlFor="tipo_actividad"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Tipo de Actividad
            </label>
            <select
              value={tipo_actividad}
              onChange={(e) => setTipoActividad(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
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
            <label
              htmlFor="estado"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Estado
            </label>
            <select
              id="estado"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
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
            <label
              htmlFor="observaciones"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Observaciones
            </label>
            <input
              type="text"
              id="observaciones"
              name="observaciones"
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Evidencia enlace */}
          <div>
            <label
              htmlFor="evidencia_enlace"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Evidencia enlace
            </label>
            <input
              type="text"
              id="evidencia_enlace"
              name="evidencia_enlace"
              value={evidencia_enlace}
              onChange={(e) => setEvidenciaEnlace(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Evidencia imagen */}
          <div>
            <label
              htmlFor="evidencia_imagen"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Evidencia imagen
            </label>
            <input
              type="file"
              id="evidencia_imagen"
              name="evidencia_imagen"
              accept="image/*"
              onChange={(e) =>
                setEvidenciaImagen(e.target.files ? e.target.files[0] : null)
              }
              className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-indigo-500 focus:border-indigo-500"
            />
            {evidencia_imagenUrl && (
              <a
                target="_blank"
                rel="noreferrer"
                href={evidencia_imagenUrl}
                className="hover:underline text-blue-500"
              >
                <Eye size={20} />
              </a>
            )}
          </div>

          {/* PDF */}
          <div>
            <label
              htmlFor="pdf"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              PDF
            </label>
            <input
              type="file"
              id="pdf"
              name="pdf"
              accept="application/pdf"
              onChange={(e) =>
                setPdf(e.target.files ? e.target.files[0] : null)
              }
              className="mt-1 block w-full py-2 px-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring focus:ring-indigo-500 focus:border-indigo-500"
            />
            {pdfUrl && (
              <a
                target="_blank"
                href={pdfUrl}
                className="hover:underline text-blue-500"
              >
                <Eye size={20} />
              </a>
            )}
          </div>

          {/* Descripción */}
          <div className="md:col-span-2">
            <label
              htmlFor="descripcion"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Descripción
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required
              className="input-primary w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-indigo-500 focus:border-indigo-500"
              rows={4}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-4">
          <button
            type="button"
            onClick={handleCancel}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
}
