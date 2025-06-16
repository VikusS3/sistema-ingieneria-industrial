/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import Select from "react-select";
import { useEffect, useState } from "react";
import { useReporteMatriculados } from "@/src/app/hooks/Matriculados/useReporteMatriculados";
import { useReporteAlumnosCurso } from "@/src/app/hooks/Matriculados/useReporteAlumnosCursos";
import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";

type SelectOption = {
  value: string;
  label: string;
};

export default function Page() {
  const [selectedMaestria, setSelectedMaestria] = useState<SelectOption | null>(
    null
  );
  const [selectedCiclo, setSelectedCiclo] = useState<SelectOption | null>(null);

  const [selectedAlumno, setSelectedAlumno] = useState<SelectOption | null>(
    null
  );

  const [selectPrograma, setSelectPrograma] = useState<SelectOption | null>(
    null
  );

  const [selectSemestre, setSelectSemestre] = useState<SelectOption | null>(
    null
  );

  // Obtener los datos de los filtros con base en la maestría y ciclo seleccionados
  const { maestrias, ciclos, alumnosDatos, isLoading } = useReporteMatriculados(
    selectedMaestria?.value,
    selectedCiclo?.value
  );

  // Configurar los filtros a enviar al backend
  const filters = {
    cod_maestria: selectedMaestria?.value || "",
    num_ciclo_ano_asig: selectedCiclo?.value || "",
  };

  // Llamar al hook de reporte con los filtros
  const {
    pdfUrl,
    PdfViewerComponent,
    setPdfUrl,
    handlePreviewAlumnosPorProgramaYCiclo,
    handleDownloadAlumnosPorProgramaYCiclo,
    handleDownloadAlumnosPorProgramaYCursos,
    handlePreviewAlumnosPorProgramaYCursos,
    handleDownloadFichaAlumnoCursos,
    handlePreviewFichaAlumnoCursos,
    handleDownloadTotalAlumnosMatPorEspecialidad,
    handlePreviewTotalAlumnosMatPorEspecialidad,
  } = useReporteAlumnosCurso(filters);

  const { semestres } = useSemestre();

  useEffect(() => {
    setPdfUrl(null);
  }, [
    selectedMaestria,
    selectedCiclo,
    selectedAlumno,
    selectPrograma,
    selectSemestre,
    setPdfUrl,
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6 text-black">
      <div className="max-w-6xl mx-auto p-10 bg-white rounded-3xl shadow-2xl space-y-10">
        {/* Volver */}
        <BackToDashboardReportes />

        {/* Título */}
        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Matriculados
        </h2>

        {/* Filtros para reporte */}
        <section className="bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-inner space-y-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Filtros para reporte general
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Programa */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Programas
              </label>
              <Select
                value={selectedMaestria}
                options={maestrias?.map((item) => ({
                  ...item,
                  value: String(item.value),
                }))}
                onChange={(v: any) => {
                  setSelectedMaestria(v);
                  setSelectedAlumno(null); // Reset alumno al cambiar programa
                }}
                placeholder="Selecciona programa"
                isLoading={isLoading}
                isClearable
                classNamePrefix="select"
              />
            </div>

            {/* Ciclo */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Ciclo
              </label>
              <Select
                value={selectedCiclo}
                options={ciclos?.map((item) => ({
                  ...item,
                  value: String(item.value),
                }))}
                onChange={(v: any) => setSelectedCiclo(v)}
                placeholder="Selecciona ciclo"
                isLoading={isLoading}
                isClearable
                classNamePrefix="select"
              />
            </div>
          </div>
        </section>

        {/* Ficha del alumno */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch gap-6">
          {/* Ficha del alumno */}
          <section className="flex-1 bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-inner space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Ficha del alumno (opcional)
            </h3>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Ficha de curso por alumno
              </label>
              <Select
                value={selectedAlumno}
                options={alumnosDatos?.map((item) => ({
                  ...item,
                  value: String(item.value),
                }))}
                onChange={setSelectedAlumno}
                placeholder="Selecciona alumno"
                isLoading={isLoading}
                isClearable
                classNamePrefix="select"
              />
            </div>
          </section>

          {/* Ficha por programa y cursos */}
          <section className="flex-1 bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-inner space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Ficha de alumnos por programa y cursos (opcional)
            </h3>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Programa
              </label>
              <Select
                value={selectPrograma}
                options={maestrias?.map((item) => ({
                  ...item,
                  value: String(item.value),
                }))}
                onChange={(v: any) => {
                  setSelectPrograma(v);
                  setSelectedAlumno(null);
                }}
                placeholder="Selecciona programa"
                isLoading={isLoading}
                isClearable
                classNamePrefix="select"
              />
            </div>
          </section>

          {/* Ficha por programa y cursos */}
          <section className="flex-1 bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-inner space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Ficha cantidad de alumnos por especialidad (opcional)
            </h3>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Semestre
              </label>
              <Select
                value={selectSemestre}
                options={semestres?.map((item) => ({
                  ...item,
                  value: String(item.nombre),
                }))}
                onChange={(v: any) => {
                  setSelectSemestre(v);
                  setSelectedAlumno(null);
                }}
                placeholder="Selecciona semestre"
                isLoading={isLoading}
                isClearable
                classNamePrefix="select"
              />
            </div>
          </section>
        </div>

        {/* Botones */}
        <section className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <button
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-lg font-medium rounded-full shadow hover:bg-blue-700 transition"
            onClick={() => {
              if (selectedAlumno) {
                handlePreviewFichaAlumnoCursos(selectedAlumno.value);
              } else if (selectPrograma) {
                handlePreviewAlumnosPorProgramaYCursos(selectPrograma.value);
              } else if (selectSemestre) {
                handlePreviewTotalAlumnosMatPorEspecialidad(
                  selectSemestre.label
                );
              } else {
                handlePreviewAlumnosPorProgramaYCiclo();
              }
            }}
          >
            <Eye className="w-5 h-5" />
            {selectedAlumno
              ? "Ver Ficha del Alumno"
              : selectPrograma
              ? "Ver Ficha por Programa"
              : selectSemestre
              ? "Ver Ficha por Semestre"
              : "Ver Reporte"}
          </button>

          <button
            className={`flex items-center gap-2 px-6 py-3 text-white text-lg font-medium rounded-full shadow transition ${
              pdfUrl
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-400 cursor-not-allowed"
            }`}
            onClick={() => {
              if (!pdfUrl) return;
              if (selectedAlumno) {
                handleDownloadFichaAlumnoCursos(selectedAlumno.value);
              } else if (selectPrograma) {
                handleDownloadAlumnosPorProgramaYCursos(selectPrograma.value);
              } else if (selectSemestre) {
                handleDownloadTotalAlumnosMatPorEspecialidad(
                  selectSemestre.label
                );
              } else {
                handleDownloadAlumnosPorProgramaYCiclo();
              }
            }}
            disabled={!pdfUrl}
          >
            <DownloadIcon className="w-5 h-5" />
            {selectedAlumno
              ? "Descargar Ficha del Alumno"
              : selectPrograma
              ? "Descargar Ficha por Programa"
              : selectSemestre
              ? "Descargar Ficha por Semestre"
              : "Descargar PDF"}
          </button>
        </section>

        {/* Vista previa */}
        {pdfUrl && (
          <section className="mt-8 p-6 bg-white border border-gray-200 rounded-2xl shadow-lg">
            <h3 className="text-xl font-semibold text-center text-gray-800 mb-4">
              Vista Previa del Reporte
            </h3>
            <div className="rounded-md overflow-hidden shadow">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
