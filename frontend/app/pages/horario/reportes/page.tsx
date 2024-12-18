"use client";

import { useState } from "react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { Eye, DownloadIcon } from "lucide-react";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { pdfjs } from "react-pdf";
import { BackToDashboardReportes } from "@/app/components/BackToDashboardReporte";
import { useDocentes } from "@/app/hooks/Docentes/useDocentes";
import Select from "react-select";
import { useReportesHorario } from "@/app/hooks/Horario/useReportesHorario";

export default function DownloadButton() {
  const { docentes, loading } = useDocentes(false);
  const {
    handleDownloadAsistenciaDocente,
    handleDownloadDocenteHorario,
    handlePreviewAsistenciaDocente,
    handlePreviewDocenteHorario,
    pdfUrl,
  } = useReportesHorario();
  const [id_docente, setIdDocente] = useState<number | null>(null);
  const [id_docente_asistencia, setIdDocenteAsistencia] = useState<
    number | null
  >(null);
  const defaultLayout = defaultLayoutPlugin();
  const pdfjsVersion = pdfjs.version;

  const docentesOptions = docentes.map((docente) => ({
    value: docente.id_docente,
    label: docente.nombre,
  }));

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-black">
      <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        {/* Botón de regreso al dashboard */}
        <BackToDashboardReportes />

        {/* Título principal */}
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Generar Reportes
        </h2>
        <div className="flex justify-center items-center gap-10">
          <div className="flex flex-col items-center gap-6 mb-8">
            {/* Sección de filtro por grado académico */}
            <div className="w-full max-w-md p-6 border border-gray-300 rounded-lg shadow-lg bg-white">
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                Obtener Horario del Docente
              </h3>
              <Select
                options={docentesOptions}
                onChange={(option) => setIdDocente(option?.value || null)}
                isDisabled={loading}
                isClearable
                placeholder="Buscar docente..."
                className="basic-single"
                classNamePrefix="select"
                required
              />

              {id_docente && (
                <div className="flex justify-center gap-4 mt-6">
                  <button
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white font-bold rounded-full shadow-md hover:bg-blue-600 transition"
                    onClick={() => handlePreviewDocenteHorario(id_docente)}
                  >
                    <Eye className="w-5 h-5" />
                    Ver Horario
                  </button>

                  <button
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white font-bold rounded-full shadow-md hover:bg-green-600 transition"
                    onClick={() =>
                      handleDownloadDocenteHorario(
                        id_docente,
                        docentes.find(
                          (docente) => docente.id_docente === id_docente
                        )?.nombre || ""
                      )
                    }
                  >
                    <DownloadIcon className="w-5 h-5" />
                    Descargar
                  </button>
                </div>
              )}
              <p className="text-sm text-gray-500 mt-3 text-center">
                Selecciona el docente para generar su horario
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-6 mb-8">
            {/* Sección de filtro por grado académico */}
            <div className="w-full max-w-md p-6 border border-gray-300 rounded-lg shadow-lg bg-white">
              <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
                Obtener Asistencia del Docente
              </h3>
              <Select
                options={docentesOptions}
                onChange={(option) =>
                  setIdDocenteAsistencia(option?.value || null)
                }
                isDisabled={loading}
                isClearable
                placeholder="Buscar docente..."
                className="basic-single"
                classNamePrefix="select"
                required
              />

              {id_docente_asistencia && (
                <div className="flex justify-center gap-4 mt-6">
                  <button
                    className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white font-bold rounded-full shadow-md hover:bg-blue-600 transition"
                    onClick={() =>
                      handlePreviewAsistenciaDocente(id_docente_asistencia)
                    }
                  >
                    <Eye className="w-5 h-5" />
                    Ver Horario
                  </button>

                  <button
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white font-bold rounded-full shadow-md hover:bg-green-600 transition"
                    onClick={() =>
                      handleDownloadAsistenciaDocente(
                        id_docente_asistencia,
                        docentes.find(
                          (docente) => docente.id_docente === id_docente
                        )?.nombre || ""
                      )
                    }
                  >
                    <DownloadIcon className="w-5 h-5" />
                    Descargar
                  </button>
                </div>
              )}
              <p className="text-sm text-gray-500 mt-3 text-center">
                Selecciona el docente para su registro de asistencia
              </p>
            </div>
          </div>
        </div>

        {pdfUrl && (
          <div className="bg-white border w-full border-gray-200 rounded-lg shadow p-4 mt-6">
            <h3 className="text-lg font-medium text-gray-600 mb-4 text-center">
              Vista Previa del Reporte de Docentes
            </h3>
            <div className="h-[750px]">
              {typeof window !== "undefined" && (
                <Worker
                  workerUrl={`https://unpkg.com/pdfjs-dist@${pdfjsVersion}/build/pdf.worker.min.js`}
                >
                  <Viewer fileUrl={pdfUrl} plugins={[defaultLayout]} />
                </Worker>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
