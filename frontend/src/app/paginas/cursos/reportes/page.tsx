"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { reporteButtons } from "@/src/app/constants/reporteOptions";
import Select from "react-select";
import { DownloadIcon } from "lucide-react";
import { useState } from "react";
import useReporteCursos from "@/src/app/hooks/Cursos/useReporteCursos";
import { toast } from "sonner";
import { useMatriculadosCursosMoodle } from "@/src/app/hooks/Matriculados/useMatriculadosCursosMoodle";
import { useFusionCursoUsuarios } from "@/src/app/hooks/Matriculados/useFusionCursoUsuarios";

export default function DownloadButton() {
  const [semestre, setSemestre] = useState("");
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
  const { PdfViewerComponent, handlePreview, pdfUrl, handleDownloadExcel } =
    useReporteCursos();
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 p-8 text-black">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-3xl shadow-2xl space-y-12">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Cursos
        </h2>

        {/* SECCIÓN 1: Archivos y Generación de Excel */}
        <section className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-700 text-center">
            1. Subir Archivos y Generar Reporte
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Matriculados */}
            <div className="space-y-2">
              <label className="block font-medium text-gray-700">
                Excel de Matriculados
              </label>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={(e) =>
                  onChangeMatriculados(e.target.files?.[0] ?? null)
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              {files.matriculados && (
                <p className="text-sm text-gray-500">
                  {files.matriculados.name}
                </p>
              )}
            </div>

            {/* Cursos */}
            <div className="space-y-2">
              <label className="block font-medium text-gray-700">
                Excel de Cursos + Código
              </label>
              <input
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={(e) => onChangeCursos(e.target.files?.[0] ?? null)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              {files.cursos && (
                <p className="text-sm text-gray-500">{files.cursos.name}</p>
              )}
            </div>
          </div>

          {error && <div className="text-red-600 text-sm">{error}</div>}

          <div className="flex justify-center">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60"
            >
              {loading ? "Generando..." : "Generar y descargar Excel"}
            </button>
          </div>
        </section>

        {/* SECCIÓN 2: Vista previa por curso */}
        <section className=" flex justify-between items-center w-full">
          <div className="space-y-4 text-center">
            <h3 className="text-2xl font-bold text-gray-700">
              2. Vista Previa por Curso
            </h3>
            <div className="flex justify-center">
              <Select
                options={reporteButtons.map((button) => ({
                  value: button.code,
                  label: button.title,
                }))}
                onChange={(option) =>
                  handlePreview(`reporte-cursos/${option?.value}`)
                }
                isClearable
                placeholder="Seleccione un curso..."
                className="w-full sm:w-96 z-10"
                classNamePrefix="select"
                required
              />
            </div>
          </div>
          <div className="space-y-4 text-center">
            <h3 className="text-2xl font-bold text-gray-700">
              3. Exportar por Código de Cursos
            </h3>
            <div className="flex justify-center gap-4 flex-wrap">
              <select
                name="semestre"
                id="semestre"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                value={semestre}
                onChange={(e) => setSemestre(e.target.value)}
              >
                <option value="">Seleccione un semestre</option>
                <option value="1">Semestre 1</option>
                <option value="2">Semestre 2</option>
              </select>
              <button
                className="flex items-center gap-3 px-6 py-3 bg-blue-500 text-white font-semibold rounded-full shadow-lg hover:bg-blue-600 transition-all disabled:opacity-50"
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
              >
                <DownloadIcon className="w-5 h-5" />
                Descargar Excel
              </button>
            </div>
          </div>
        </section>

        {/* SECCION 3: Fusion de archivos*/}
        <section className="space-y-6">
          <div className="space-y-4 text-center">
            <h3 className="text-2xl font-bold text-gray-700">
              3. Fusionar archivos
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Matriculados */}
              <div className="space-y-2">
                <label className="block font-medium text-gray-700">
                  Excel de Cursos
                </label>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) =>
                    onChangeCursosFusion(e.target.files?.[0] ?? null)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
                {filesFusion.cursos && (
                  <p className="text-sm text-gray-500">
                    {filesFusion.cursos.name}
                  </p>
                )}
              </div>

              {/* Cursos */}
              <div className="space-y-2">
                <label className="block font-medium text-gray-700">
                  Excel de Usuarios
                </label>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) =>
                    onChangeUsuariosFusion(e.target.files?.[0] ?? null)
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
                {filesFusion.usuarios && (
                  <p className="text-sm text-gray-500">
                    {filesFusion.usuarios.name}
                  </p>
                )}
              </div>
            </div>

            {errorFusion && (
              <div className="text-red-600 text-sm">{errorFusion}</div>
            )}

            <div className="flex justify-center">
              <button
                onClick={handleSubmitFusion}
                disabled={loadingFusion}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition disabled:opacity-60"
              >
                {loadingFusion ? "Generando..." : "Generar y descargar Excel"}
              </button>
            </div>
          </div>
        </section>

        {/* Vista previa PDF */}
        {pdfUrl && (
          <section className="bg-gray-50 border border-gray-200 rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Vista Previa del Reporte de Cursos
            </h3>
            <div className="h-[750px]">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
