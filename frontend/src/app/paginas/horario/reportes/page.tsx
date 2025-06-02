"use client";

import { useEffect, useState } from "react";
import {
  Eye,
  DownloadIcon,
  FileTextIcon,
  ClipboardListIcon,
  CalendarIcon,
} from "lucide-react";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import { useDocentes } from "@/src/app/hooks/Docentes/useDocentes";
import Select from "react-select";
import { useReportesHorario } from "@/src/app/hooks/Horario/useReportesHorario";
import dynamic from "next/dynamic";

export default function DownloadButton() {
  const { docentes, loading } = useDocentes();
  const {
    handleDownloadAsistenciaDocente,
    handleDownloadDocenteHorario,
    handlePreviewAsistenciaDocente,
    handlePreviewDocenteHorario,
    setPdfUrl,
    pdfUrl,
  } = useReportesHorario();
  const [id_docente, setIdDocente] = useState<number | null>(null);
  const [id_docente_asistencia, setIdDocenteAsistencia] = useState<
    number | null
  >(null);
  const PdfViewerComponent = dynamic(
    () => import("@/src/app/components/ui/PdfViewerComponent")
  );

  const docentesOptions = docentes.map((docente) => ({
    value: docente.id_docente,
    label: `${docente.nombre} ${docente.apellido}`,
  }));

  useEffect(() => {
    setPdfUrl(null);
  }, [setPdfUrl, id_docente, id_docente_asistencia]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-8 text-black">
      <div className="max-w-7xl mx-auto p-8 bg-white rounded-2xl shadow-2xl">
        {/* Botón de regreso */}
        <BackToDashboardReportes />

        {/* Título */}
        <h2 className="text-4xl font-extrabold text-gray-800 mb-10 text-center border-b pb-4">
          Generar Reportes de Docentes
        </h2>

        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-10">
          {/* Reporte de Horario */}
          <div className="flex-1 bg-gradient-to-br from-white to-gray-50 p-6 border border-gray-300 rounded-xl shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-6 text-center flex items-center justify-center gap-2">
                <CalendarIcon className="w-6 h-6 text-blue-500" />
                Horario del Docente
              </h3>
              <Select
                options={docentesOptions}
                onChange={(option) => setIdDocente(option?.value || null)}
                isDisabled={loading}
                isClearable
                placeholder="Buscar docente..."
                className="basic-single z-10"
                classNamePrefix="select"
                required
              />
            </div>
            {id_docente && (
              <div className="flex justify-center gap-4 mt-8">
                <button
                  className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition"
                  onClick={() => handlePreviewDocenteHorario(id_docente)}
                >
                  <Eye className="w-5 h-5" />
                  Ver Horario
                </button>

                <button
                  className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 transition"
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
            <p className="text-xs text-gray-500 mt-4 text-center">
              Selecciona el docente para generar su horario
            </p>
          </div>

          {/* Reporte de Asistencia */}
          <div className="flex-1 bg-gradient-to-br from-white to-gray-50 p-6 border border-gray-300 rounded-xl shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-6 text-center flex items-center justify-center gap-2">
                <ClipboardListIcon className="w-6 h-6 text-indigo-500" />
                Asistencia del Docente
              </h3>
              <Select
                options={docentesOptions}
                onChange={(option) =>
                  setIdDocenteAsistencia(option?.value || null)
                }
                isDisabled={loading}
                isClearable
                placeholder="Buscar docente..."
                className="basic-single z-10"
                classNamePrefix="select"
                required
              />
            </div>
            {id_docente_asistencia && (
              <div className="flex justify-center gap-4 mt-8">
                <button
                  className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition"
                  onClick={() =>
                    handlePreviewAsistenciaDocente(id_docente_asistencia)
                  }
                >
                  <Eye className="w-5 h-5" />
                  Ver Reporte
                </button>

                <button
                  className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 transition"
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
            <p className="text-xs text-gray-500 mt-4 text-center">
              Selecciona el docente para generar su asistencia
            </p>
          </div>
        </div>

        {/* Vista previa PDF */}
        {pdfUrl && (
          <div className="bg-white border w-full border-gray-200 rounded-xl shadow-lg p-6 mt-10">
            <h3 className="text-xl font-semibold text-gray-700 mb-6 text-center flex items-center justify-center gap-2">
              <FileTextIcon className="w-6 h-6 text-blue-500" />
              Vista Previa del Reporte
            </h3>
            <div className="h-[750px]">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
