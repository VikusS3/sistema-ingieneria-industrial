/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useEstadisticaForm } from "@/src/app/hooks/Formularios/useEstadisticaForm";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { Loading } from "@/src/app/components/ui/Loading";
import { Clipboard } from "lucide-react";
import { useEvaluacionDocente } from "@/src/app/hooks/Formularios/useEvaluacionDocente";

const Page = () => {
  const searchParams = useSearchParams();
  const [formularioId, setFormularioId] = useState<number | null>(null);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id) {
      setFormularioId(Number(id));
    }
  }, [searchParams]);

  const {
    PdfViewerComponent,
    handleDownload,
    handlePreview,
    pdfUrl,
    handleDownloadMesaEvaluacion,
    handlePreviewMesaEvaluacion,
  } = useEvaluacionDocente();

  const { loading } = useEstadisticaForm(formularioId);

  if (loading) {
    return <Loading message="Cargando Estadísticas" />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Encabezado */}
      <header className="mb-8 flex flex-col md:flex-row justify-between items-center w-full bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <Clipboard className="w-10 h-10 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-800">
            Generar Reportes de la Encuesta
          </h1>
        </div>
        <BackButton title="Volver a Encuestas" href="/paginas/encuestas" />
      </header>

      {/* Botones de acción */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <button
          onClick={async () =>
            await handlePreview(formularioId?.toString() ?? "")
          }
          className="bg-blue-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300"
        >
          Ver Reporte Despempeño Docente
        </button>
        <button
          onClick={() => handleDownload(formularioId?.toString() ?? "")}
          className="bg-green-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300"
        >
          Descargar Reporte Desempeño Docente
        </button>
        <button
          onClick={async () =>
            await handlePreviewMesaEvaluacion(formularioId?.toString() ?? "")
          }
          className="bg-blue-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300"
        >
          Ver Reporte de Mesa de Evaluación
        </button>
        <button
          onClick={() =>
            handleDownloadMesaEvaluacion(formularioId?.toString() ?? "")
          }
          className="bg-green-600 text-white px-5 py-3 rounded-lg shadow-md hover:bg-green-700 transition-all duration-300"
        >
          Descargar Reporte de Mesa de Evaluación
        </button>
      </div>

      {/* Vista previa del PDF */}
      <div className="max-w-6xl mx-auto p-6">
        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-700 text-center mb-4">
              Vista Previa del Reporte de Docentes
            </h3>
            <div className="h-[750px] overflow-hidden rounded-lg border border-gray-300">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
