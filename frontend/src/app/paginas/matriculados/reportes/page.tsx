/* eslint-disable @typescript-eslint/no-explicit-any */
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

  const [selectedAlumno, setSelectedAlumno] = useState<SelectOption | null>(
    null
  );

  // Obtener los datos de los filtros con base en la maestría y ciclo seleccionados
  const {
    maestrias,
    ciclos,
    semestres,
    secciones,
    asignaturas,
    alumnosDatos,
    isLoading,
  } = useReporteMatriculados(selectedMaestria?.value, selectedCiclo?.value);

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
    handleDownloadFichaAlumnoCursos,
    handlePreviewFichaAlumnoCursos,
  } = useReporteAlumnosCurso(filters);

  useEffect(() => {
    setPdfUrl(null);
  }, [
    selectedMaestria,
    selectedCiclo,
    selectedSemestre,
    selectedSeccion,
    selectedAsignatura,
    selectedAlumno,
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

        {/* Filtros */}
        <section className="bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-inner">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                label: "Maestría",
                value: selectedMaestria,
                options: maestrias,
                onChange: (v: any) => {
                  setSelectedMaestria(v);
                  setSelectedAsignatura(null);
                },
              },
              {
                label: "Ciclo",
                value: selectedCiclo,
                options: ciclos,
                onChange: (v: any) => {
                  setSelectedCiclo(v);
                  setSelectedAsignatura(null);
                },
              },
              {
                label: "Semestre",
                value: selectedSemestre,
                options: semestres,
                onChange: setSelectedSemestre,
              },
              {
                label: "Sección",
                value: selectedSeccion,
                options: secciones,
                onChange: setSelectedSeccion,
              },
              {
                label: "Asignatura",
                value: selectedAsignatura,
                options: asignaturas,
                onChange: setSelectedAsignatura,
                isDisabled: !selectedMaestria || !selectedCiclo,
              },
              {
                label: "Ficha de curso por alumno",
                value: selectedAlumno,
                options: alumnosDatos,
                onChange: setSelectedAlumno,
              },
            ].map(({ label, value, options, onChange, isDisabled }, i) => (
              <div key={i}>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  {label}
                </label>
                <Select
                  value={value}
                  options={options?.map((item) => ({
                    ...item,
                    value: String(item.value),
                  }))}
                  onChange={onChange}
                  placeholder={`Selecciona ${label.toLowerCase()}`}
                  isLoading={isLoading}
                  isClearable
                  isDisabled={isDisabled}
                  //className="z-10"
                  classNamePrefix="select"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Botones */}
        <section className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <button
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-lg font-medium rounded-full shadow hover:bg-blue-700 transition"
            onClick={() => {
              if (selectedAlumno) {
                handlePreviewFichaAlumnoCursos(selectedAlumno.value);
              } else {
                handlePreview();
              }
            }}
          >
            <Eye className="w-5 h-5" />
            {selectedAlumno ? "Ver Ficha del Alumno" : "Ver Reporte"}
          </button>

          <button
            className={`flex items-center gap-2 px-6 py-3 text-white text-lg font-medium rounded-full shadow transition
           ${
             pdfUrl
               ? "bg-green-600 hover:bg-green-700"
               : "bg-gray-400 cursor-not-allowed"
           }`}
            onClick={() => {
              if (!pdfUrl) return;
              if (selectedAlumno) {
                handleDownloadFichaAlumnoCursos(selectedAlumno.value);
              } else {
                handleDownload();
              }
            }}
            disabled={!pdfUrl}
          >
            <DownloadIcon className="w-5 h-5" />
            {selectedAlumno ? "Descargar Ficha" : "Descargar PDF"}
          </button>
        </section>

        {/* Vista previa */}
        {pdfUrl && (
          <section className="mt-8 p-6 bg-white border border-gray-200 rounded-2xl shadow-lg -z-10">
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
