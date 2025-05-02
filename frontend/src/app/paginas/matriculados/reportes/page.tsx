"use client";
import { Eye, DownloadIcon } from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import Select from "react-select";
import { useEffect, useState } from "react";
import { useReporteMatriculados } from "@/src/app/hooks/Matriculados/useReporteMatriculados";
import { useReporteAlumnosCurso } from "@/src/app/hooks/Matriculados/useReporteAlumnosCursos";

type SelectOption = {
  value: string;
  label: string;
};

export default function Page() {
  const [selectedMaestria, setSelectedMaestria] = useState<SelectOption | null>(
    null
  );
  const [selectedCiclo, setSelectedCiclo] = useState<SelectOption | null>(null);
  const [selectedSemestre, setSelectedSemestre] = useState<SelectOption | null>(
    null
  );
  const [selectedSeccion, setSelectedSeccion] = useState<SelectOption | null>(
    null
  );
  const [selectedAsignatura, setSelectedAsignatura] =
    useState<SelectOption | null>(null);

  // Obtener los datos de los filtros con base en la maestría y ciclo seleccionados
  const { maestrias, ciclos, semestres, secciones, asignaturas, isLoading } =
    useReporteMatriculados(selectedMaestria?.value, selectedCiclo?.value);

  // Configurar los filtros a enviar al backend
  const filters = {
    cod_maestria: selectedMaestria?.value || "",
    cod_seccion: selectedSeccion?.value || "",
    cod_semestre: selectedSemestre?.value || "",
    num_ciclo_ano_asig: selectedCiclo?.value || "",
    cod_asignatura: selectedAsignatura?.value || "",
  };

  // Llamar al hook de reporte con los filtros
  const {
    handleDownload,
    handlePreview,
    pdfUrl,
    PdfViewerComponent,
    setPdfUrl,
  } = useReporteAlumnosCurso(filters);

  useEffect(() => {
    setPdfUrl(null);
  }, [
    selectedMaestria,
    selectedCiclo,
    selectedSemestre,
    selectedSeccion,
    selectedAsignatura,
    setPdfUrl,
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-3xl shadow-2xl space-y-10">
        {/* Volver */}
        <BackToDashboardReportes />

        {/* Título */}
        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Matriculados
        </h2>

        {/* Filtros */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Maestría
            </label>
            <Select
              options={maestrias?.map((item) => ({
                ...item,
                value: String(item.value),
              }))}
              value={selectedMaestria}
              onChange={(value) => {
                setSelectedMaestria(value);
                setSelectedAsignatura(null);
              }}
              isLoading={isLoading}
              placeholder="Selecciona una maestría"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Ciclo
            </label>
            <Select
              options={ciclos?.map((item) => ({
                ...item,
                value: String(item.value),
              }))}
              value={selectedCiclo}
              onChange={(value) => {
                setSelectedCiclo(value);
                setSelectedAsignatura(null);
              }}
              isLoading={isLoading}
              placeholder="Selecciona un ciclo"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Semestre
            </label>
            <Select
              options={semestres?.map((item) => ({
                ...item,
                value: String(item.value),
              }))}
              value={selectedSemestre}
              onChange={setSelectedSemestre}
              isLoading={isLoading}
              placeholder="Selecciona un semestre"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Sección
            </label>
            <Select
              options={secciones?.map((item) => ({
                ...item,
                value: String(item.value),
              }))}
              value={selectedSeccion}
              onChange={setSelectedSeccion}
              isLoading={isLoading}
              placeholder="Selecciona una sección"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Asignatura
            </label>
            <Select
              options={asignaturas?.map((item) => ({
                ...item,
                value: String(item.value),
              }))}
              value={selectedAsignatura}
              onChange={setSelectedAsignatura}
              isLoading={isLoading}
              placeholder="Selecciona una asignatura"
              isDisabled={!selectedMaestria || !selectedCiclo}
            />
          </div>
        </div>

        {/* Botones */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-4">
          <button
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-lg font-medium rounded-full shadow hover:bg-blue-700 transition"
            onClick={handlePreview}
          >
            <Eye className="w-5 h-5" />
            Ver Reporte
          </button>

          <button
            className={`flex items-center gap-2 px-6 py-3 text-white text-lg font-medium rounded-full shadow transition
                ${
                  pdfUrl
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
            onClick={handleDownload}
            disabled={!pdfUrl}
          >
            <DownloadIcon className="w-5 h-5" />
            Descargar PDF
          </button>
        </div>

        {/* Vista previa */}
        {pdfUrl && (
          <div className="mt-8 p-4 border border-gray-200 rounded-xl bg-gray-50 shadow-inner">
            <h3 className="text-xl font-semibold text-center text-gray-800 mb-4">
              Vista previa del reporte
            </h3>
            <PdfViewerComponent pdfUrl={pdfUrl} />
          </div>
        )}
      </div>
    </div>
  );
}
