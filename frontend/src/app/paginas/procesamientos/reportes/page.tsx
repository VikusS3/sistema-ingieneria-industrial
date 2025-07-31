"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";

import { useMatriculadosCursosMoodle } from "@/src/app/hooks/Matriculados/useMatriculadosCursosMoodle";
import { useFusionCursoUsuarios } from "@/src/app/hooks/Matriculados/useFusionCursoUsuarios";

export default function DownloadButton() {
  const {
    files,
    loading,
    error,
    onChangeMatriculados,
    onChangeCursos,
    handleSubmit,
  } = useMatriculadosCursosMoodle();

  const {
    filesFusion,
    loadingFusion,
    errorFusion,
    onChangeCursosFusion,
    onChangeUsuariosFusion,
    handleSubmitFusion,
  } = useFusionCursoUsuarios();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-8 space-y-10">
        {/* Botón de regreso */}
        <BackToDashboardReportes />

        {/* Título principal */}
        <header className="space-y-3 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800">
            📊 Reporte de Cursos
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Primero, suba los dos archivos Excel de matriculados y códigos de
            cursos. Luego, suba los archivos de fusión de cursos de los alumnos
            generados anteriormente y únalos con los usuarios.
          </p>
        </header>

        {/* SECCIÓN 1 */}
        <section className="space-y-6">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <span className="text-blue-600 font-bold">1</span> Subir
            Matriculados y Código de Cursos
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Matriculados */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Excel de Matriculados
              </label>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={(e) =>
                  onChangeMatriculados(e.target.files?.[0] ?? null)
                }
                className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {files.matriculados && (
                <p className="mt-1 text-xs text-gray-500">
                  {files.matriculados.name}
                </p>
              )}
            </div>

            {/* Cursos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Excel Código de Cursos
              </label>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={(e) => onChangeCursos(e.target.files?.[0] ?? null)}
                className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {files.cursos && (
                <p className="mt-1 text-xs text-gray-500">
                  {files.cursos.name}
                </p>
              )}
            </div>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition-colors disabled:opacity-60"
            >
              {loading ? "Generando..." : "Generar y descargar Excel"}
            </button>
          </div>
        </section>

        {/* SECCIÓN 2 */}
        <section className="space-y-6 border-t pt-6">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <span className="text-blue-600 font-bold">2</span> Fusionar Archivos
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Cursos y alumnos */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Excel de Cursos y Alumnos
              </label>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={(e) =>
                  onChangeCursosFusion(e.target.files?.[0] ?? null)
                }
                className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {filesFusion.cursos && (
                <p className="mt-1 text-xs text-gray-500">
                  {filesFusion.cursos.name}
                </p>
              )}
            </div>

            {/* Usuarios */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Excel de Usuarios
              </label>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={(e) =>
                  onChangeUsuariosFusion(e.target.files?.[0] ?? null)
                }
                className="block w-full text-sm text-gray-600 border border-gray-300 rounded-lg cursor-pointer bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {filesFusion.usuarios && (
                <p className="mt-1 text-xs text-gray-500">
                  {filesFusion.usuarios.name}
                </p>
              )}
            </div>
          </div>

          {errorFusion && <p className="text-red-500 text-sm">{errorFusion}</p>}

          <div className="flex justify-center">
            <button
              onClick={handleSubmitFusion}
              disabled={loadingFusion}
              className="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition-colors disabled:opacity-60"
            >
              {loadingFusion ? "Generando..." : "Generar y descargar Excel"}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
