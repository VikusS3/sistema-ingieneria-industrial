"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import ContainerSelect from "@/src/app/components/postulantes/ContainerSelect";
import PDFViewerComponent from "@/src/app/components/ui/PdfViewerComponent";
import useReporteAsistencia from "@/src/app/hooks/Asistencia/useReporteAsistencia";
import { useHorarios } from "@/src/app/hooks/Horario/useHorario";
import { useEffect, useState } from "react";
import Select from "react-select";

export default function Asistencia() {
  const { horarios } = useHorarios();
  const {
    handlePreview,
    pdfUrl,
    setPdfUrl,
    handleDownload,
    handleDownloadSemana,
    handlePreviewSemana,
  } = useReporteAsistencia();

  const [idHorario, setIdHorario] = useState<number | null>(null);
  const [idHorarioSemana, setIdHorarioSemana] = useState<number | null>(null);
  const [semana, setSemana] = useState<number | null>(null);

  useEffect(() => {
    setPdfUrl(null);
    setIdHorario(null);
    setIdHorarioSemana(null);
    setSemana(null);
  }, [setPdfUrl, setIdHorario, setIdHorarioSemana, setSemana]);

  const horarioOptions = horarios.map((horario) => ({
    value: horario.id_horario,
    label: `${horario.curso.nombre} - ${horario.curso.seccion} - ${horario.curso.ciclo} - ${horario.curso.programa.nombre}`,
  }));

  const semanasOptions = Array.from({ length: 16 }, (_, i) => ({
    value: i + 1,
    label: `Semana ${i + 1}`,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 py-10 px-4 sm:px-8 text-black">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-2xl p-6 sm:p-10 space-y-10">
        <BackToDashboardReportes />

        <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 border-b pb-4">
          Generar Reportes de Asistencia
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Reporte completo por curso */}
          <ContainerSelect
            title="Reporte General de Asistencia"
            description="Selecciona un horario para obtener el reporte completo del curso."
            icon="📄"
          >
            <div className="w-full flex flex-col gap-4 z-20">
              <Select
                options={horarioOptions}
                onChange={(option) => {
                  if (option?.value) {
                    setIdHorario(option.value);
                    handlePreview(option.value);
                  } else {
                    setIdHorario(null);
                  }
                }}
                isClearable
                placeholder="Seleccione un horario..."
                className="z-10 w-full"
                classNamePrefix="select"
              />

              {idHorario && (
                <button
                  onClick={() => handleDownload(idHorario)}
                  className="bg-blue-700 text-white py-2 px-4 rounded-lg hover:bg-blue-800 transition-all"
                >
                  Descargar Reporte General
                </button>
              )}
            </div>
          </ContainerSelect>

          {/* Reporte por semana */}
          <ContainerSelect
            title="Reporte de Asistencia por Semana"
            description="Selecciona un horario y una semana para generar el reporte específico."
            icon="📆"
          >
            <div className="w-full flex flex-col gap-4">
              <Select
                options={horarioOptions}
                onChange={(option) => {
                  const val = option?.value ?? null;
                  setIdHorarioSemana(val);
                  if (val && semana) {
                    handlePreviewSemana(val, semana);
                  }
                }}
                isClearable
                placeholder="Seleccione un horario..."
                classNamePrefix="select"
              />

              <Select
                options={semanasOptions}
                onChange={(option) => {
                  const sem = option?.value ?? null;
                  setSemana(sem);
                  if (idHorarioSemana && sem) {
                    handlePreviewSemana(idHorarioSemana, sem);
                  }
                }}
                isClearable
                placeholder="Seleccione una semana..."
                classNamePrefix="select"
              />
            </div>

            {idHorarioSemana && semana && (
              <div className="mt-4">
                <button
                  onClick={() => handleDownloadSemana(idHorarioSemana, semana)}
                  className="bg-green-700 text-white py-2 px-4 rounded-lg hover:bg-green-800 transition-all"
                >
                  Descargar Reporte de Semana
                </button>
              </div>
            )}
          </ContainerSelect>
        </div>

        {/* Vista previa PDF */}
        {pdfUrl && (
          <div className="bg-gray-50 border border-gray-200 rounded-2xl shadow-lg p-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-700 mb-4">
              Vista Previa del Reporte
            </h2>
            <div className="w-full h-[600px] rounded-lg overflow-hidden">
              <PDFViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
