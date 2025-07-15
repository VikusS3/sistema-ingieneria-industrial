"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { Clipboard } from "lucide-react";
import { useEvaluacionDocente } from "@/src/app/hooks/Formularios/useEvaluacionDocente";
import Select from "react-select";

const Page = () => {
  const searchParams = useSearchParams();
  const [formularioId, setFormularioId] = useState<number | null>(null);
  const [docenteSeleccionado, setDocenteSeleccionado] = useState<string | null>(
    null
  );

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) setFormularioId(Number(id));
  }, [searchParams]);

  const {
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    pdfUrl,
    handleDownloadMesaEvaluacion,
    handlePreviewMesaEvaluacion,
    handleDownloadIndividual,
    handlePreviewIndividual,
    handleDownloadCurso,
    handlePreviewCurso,
    handleDownloadCursoExcel,
    handleDownloadDocenteExcel,
    query,
  } = useEvaluacionDocente();

  return (
    <div className="min-h-screen max-w-6xl mx-auto bg-gray-50 p-6 sm:p-10">
      {/* Encabezado */}
      <header className="mb-8 flex flex-col md:flex-row justify-between items-center bg-white p-6 rounded-xl shadow border">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <Clipboard className="w-10 h-10 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-800">
            Reportes de la Encuesta de Satisfacción
          </h1>
        </div>
        <BackButton title="Volver a Encuestas" href="/paginas/encuestas" />
      </header>

      {/* Selección Individual */}
      <section className="mb-10 bg-white p-6 rounded-xl shadow border">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Reporte Individual por Docente
        </h2>
        <div className="grid sm:grid-cols-4 gap-4 items-center">
          <Select
            options={query.data?.map((encuesta) => ({
              value: encuesta,
              label: encuesta,
            }))}
            onChange={(selectedOption) =>
              setDocenteSeleccionado(selectedOption?.value ?? null)
            }
            isClearable
            placeholder="Selecciona un docente"
            className="z-10 col-span-2 md:col-span-2"
          />

          <button
            disabled={!docenteSeleccionado}
            onClick={() =>
              handlePreviewIndividual(
                formularioId?.toString() ?? "",
                docenteSeleccionado!
              )
            }
            className={`px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 ${
              docenteSeleccionado
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Ver Reporte Individual
          </button>

          <button
            disabled={!docenteSeleccionado}
            onClick={() =>
              handleDownloadIndividual(
                formularioId?.toString() ?? "",
                docenteSeleccionado!
              )
            }
            className={`px-4 py-2 rounded-lg text-white font-medium transition-all duration-300 ${
              docenteSeleccionado
                ? "bg-green-600 hover:bg-green-700"
                : "bg-gray-300 cursor-not-allowed"
            }`}
          >
            Descargar Reporte Individual
          </button>
        </div>
      </section>

      {/* Acciones Generales */}
      <section className="mb-12 bg-white p-8 rounded-2xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center gap-2">
          📊 Reportes Generales
        </h2>

        {/* Fila 1: Reporte Desempeño Docente y Unidad de Posgrado */}
        <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={() => handlePreview(formularioId?.toString() ?? "")}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all"
          >
            📄 Ver Reporte Desempeño Docente
          </button>
          <button
            onClick={() => handleDownload(formularioId?.toString() ?? "")}
            className="bg-green-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all"
          >
            🔽 Descargar Reporte Desempeño Docente
          </button>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={() =>
              handlePreviewMesaEvaluacion(formularioId?.toString() ?? "")
            }
            className="bg-blue-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all"
          >
            📄 Ver Reporte Unidad de Posgrado
          </button>
          <button
            onClick={() =>
              handleDownloadMesaEvaluacion(formularioId?.toString() ?? "")
            }
            className="bg-green-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all"
          >
            🔽 Descargar Reporte Unidad de Posgrado
          </button>
        </div>

        {/* Fila 2: Reporte General de Encuestas */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          <button
            onClick={() => handlePreviewCurso(formularioId?.toString() ?? "")}
            className="bg-blue-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all"
          >
            📄 Ver Reporte General de Encuestas Cursos
          </button>
          <button
            onClick={() => handleDownloadCurso(formularioId?.toString() ?? "")}
            className="bg-green-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all"
          >
            🔽 Descargar Reporte General de Encuestas Cursos
          </button>
          <button
            onClick={() =>
              handleDownloadCursoExcel(formularioId?.toString() ?? "")
            }
            className="bg-orange-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-orange-700 transition-all"
          >
            🔽 Descargar Excel Reporte General de Encuestas Cursos
          </button>

          <button
            onClick={() =>
              handleDownloadDocenteExcel(formularioId?.toString() ?? "")
            }
            className="bg-orange-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-orange-700 transition-all"
          >
            🔽 Descargar Excel Reporte General de Encuestas Docentes
          </button>
        </div>
      </section>

      {/* Vista previa */}
      {pdfUrl && (
        <section className="bg-white border rounded-xl shadow p-6">
          <h3 className="text-lg font-semibold text-center text-gray-700 mb-4">
            Vista Previa del Reporte
          </h3>
          <div className="h-[750px] overflow-hidden rounded-lg border border-gray-300">
            <PdfViewerComponent pdfUrl={pdfUrl} />
          </div>
        </section>
      )}
    </div>
  );
};

export default Page;
