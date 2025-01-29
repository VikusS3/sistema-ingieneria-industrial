/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useEstadisticaForm } from "@/src/app/hooks/Formularios/useEstadisticaForm";
import { BackButton } from "@/src/app/components/BackButton";
import { Loading } from "@/src/app/components/Loading";
import { LayoutGrid } from "lucide-react";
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
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas de la Encuesta
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>
        <BackButton title="Volver a Encuestas" href="/paginas/encuestas" />
      </header>

      <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
        <button
          onClick={async () =>
            await handlePreview(formularioId?.toString() ?? "")
          }
          className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition duration-300"
        >
          Ver Reporte
        </button>
        <button
          onClick={() => handleDownload(formularioId?.toString() ?? "")}
          className="bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 transition duration-300"
        >
          Descargar Reporte
        </button>

        <button
          onClick={async () =>
            await handlePreviewMesaEvaluacion(formularioId?.toString() ?? "")
          }
          className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition duration-300"
        >
          Ver Reporte de Mesa de Evaluación
        </button>
        <button
          onClick={() =>
            handleDownloadMesaEvaluacion(formularioId?.toString() ?? "")
          }
          className="bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:bg-green-600 transition duration-300"
        >
          Descargar Reporte de Mesa de Evaluación
        </button>
      </div>

      <div className="max-w-[1450px] mx-auto p-4">
        {pdfUrl && (
          <div className="bg-white border w-full border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Docentes
            </h3>
            <div className="h-[750px]">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
