"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";

import { useMatriculadosCursosMoodle } from "@/src/app/hooks/Matriculados/useMatriculadosCursosMoodle";
import { useFusionCursoUsuarios } from "@/src/app/hooks/Matriculados/useFusionCursoUsuarios";

import { useState } from "react";
import useReporteCursos from "@/src/app/hooks/Cursos/useReporteCursos";
import { toast } from "sonner";
import { DownloadIcon, UploadIcon } from "lucide-react";

export default function DownloadButton() {
  const [semestre, setSemestre] = useState("");

  const { handleDownloadExcel } = useReporteCursos();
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

        {/* Encabezado */}
        <header className="space-y-3 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800">
            📊 Generarador de Plantillas Excel Para Moodle
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Primero, suba los dos archivos Excel de matriculados y códigos de
            cursos. Luego, suba los archivos de fusión de cursos de los alumnos
            generados anteriormente y únalos con los usuarios.
          </p>
        </header>

        {/* Generar Código de Cursos */}
        <section>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <span className="text-blue-600 font-bold">①</span>
              <span>Generar Código de Cursos</span>
            </h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <select
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={semestre}
                onChange={(e) => setSemestre(e.target.value)}
              >
                <option value="">Seleccione un semestre</option>
                <option value="1">Semestre 1</option>
                <option value="2">Semestre 2</option>
              </select>
              <button
                onClick={() => {
                  if (!semestre) {
                    toast("Por favor seleccione un semestre");
                    return;
                  }
                  handleDownloadExcel(
                    "exportar-cursos",
                    `reporte-cursos-${semestre}-${new Date().getFullYear()}.xlsx`,
                    parseInt(semestre)
                  );
                }}
                disabled={!semestre}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Excel
              </button>
            </div>
          </div>
        </section>

        {/* Subir Matriculados y Código de Cursos */}
        <section className="space-y-6 border-t pt-6">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <span className="text-blue-600 font-bold">②</span> Subir
            Matriculados y Código de Cursos
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Matriculados */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <UploadIcon className="w-4 h-4 text-blue-500" />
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
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <UploadIcon className="w-4 h-4 text-blue-500" />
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
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  Procesando...
                </>
              ) : (
                "Generar Plantilla"
              )}
            </button>
          </div>
        </section>

        {/* Fusionar Archivos */}
        <section className="space-y-6 border-t pt-6">
          <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <span className="text-blue-600 font-bold">③</span> Fusionar Archivos
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Cursos y alumnos */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
              <label className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <UploadIcon className="w-4 h-4 text-blue-500" />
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
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-sm">
              <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <UploadIcon className="w-4 h-4 text-blue-500" />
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
              {loadingFusion ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    ></path>
                  </svg>
                  Procesando...
                </>
              ) : (
                "Generar y descargar Excel"
              )}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
