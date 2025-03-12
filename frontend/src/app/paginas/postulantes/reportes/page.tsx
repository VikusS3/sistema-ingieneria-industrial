"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import useReportePostulantes from "@/src/app/hooks/Postulantes/useReportePostulantes";
import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";
import Select from "react-select";

export default function DownloadButton() {
  const {
    pdfUrl,
    PdfViewerComponent,
    handlePreviewPostulantesSemestre,
    handlePreviewPostulantesSemestreVacantes,
    handlePreviewPostulantesDatosSemestre,
  } = useReportePostulantes();
  const { semestres } = useSemestre(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-8 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-xl shadow-xl">
        <BackToDashboardReportes />

        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center border-b pb-4">
          Reporte de Alumnos Inscritos
        </h2>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex flex-col justify-center items-center gap-6 w-full lg:w-1/2">
            <label
              htmlFor="semestre"
              className="text-lg font-semibold text-gray-800"
            >
              Ver Reporte por Semestre:
            </label>
            <Select
              options={semestres.map((semestre) => ({
                value: semestre.id_semestre,
                label: semestre.nombre,
              }))}
              onChange={(option) =>
                handlePreviewPostulantesSemestre(option?.label || "")
              }
              isClearable
              placeholder="Seleccione un semestre..."
              className="w-full sm:w-80 z-10"
              classNamePrefix="select"
              required
            />
          </div>

          <div className="flex flex-col justify-center items-center gap-6 w-full lg:w-1/2">
            <label htmlFor="" className="text-lg font-semibold text-gray-800">
              Datos Postulantes
            </label>
            <Select
              options={semestres.map((semestre) => ({
                value: semestre.id_semestre,
                label: semestre.nombre,
              }))}
              onChange={(option) =>
                handlePreviewPostulantesDatosSemestre(option?.label || "")
              }
              isClearable
              placeholder="Seleccione un semestre..."
              className="w-full sm:w-80 z-10"
              classNamePrefix="select"
              required
            />
          </div>

          <div className="flex flex-col justify-center items-center gap-6 w-full lg:w-1/2">
            <label
              htmlFor="semestre"
              className="text-lg font-semibold text-gray-800"
            >
              Ver Reporte por Semestre y Vacantes:
            </label>
            <Select
              options={semestres.map((semestre) => ({
                value: semestre.id_semestre,
                label: semestre.nombre,
              }))}
              onChange={(option) =>
                handlePreviewPostulantesSemestreVacantes(option?.label || "")
              }
              isClearable
              placeholder="Seleccione un semestre..."
              className="w-full sm:w-80 z-10"
              classNamePrefix="select"
              required
            />
          </div>
        </div>

        {pdfUrl && (
          <div className="bg-gray-50 border border-gray-300 rounded-lg shadow-lg p-6 mt-8">
            <h3 className="text-xl font-semibold text-gray-700 mb-6 text-center">
              Vista Previa del Reporte de Postulantes
            </h3>
            <div className="w-full h-full rounded-lg overflow-hidden">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
