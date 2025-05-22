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
    handlePreviewPostulantesCarreras,
  } = useReportePostulantes();
  const { semestres } = useSemestre();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-6 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-2xl space-y-8">
        <BackToDashboardReportes />

        <h2 className="text-4xl font-bold text-indigo-700 text-center">
          Reporte de Alumnos Inscritos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <span className="text-indigo-600 text-2xl mb-4">📊</span>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              Reporte por Semestre
            </h3>
            <p className="text-gray-600 text-sm text-center mb-4">
              Consulta los postulantes según el semestre seleccionado.
            </p>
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
              className="w-full z-10"
              classNamePrefix="select"
            />
          </div>

          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <span className="text-indigo-600 text-2xl mb-4">📑</span>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              Datos Postulantes
            </h3>
            <p className="text-gray-600 text-sm text-center mb-4">
              Visualiza la información general de los postulantes.
            </p>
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
              className="w-full z-10"
              classNamePrefix="select"
            />
          </div>

          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <span className="text-indigo-600 text-2xl mb-4">🎯</span>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              Reporte por Semestre y Vacantes
            </h3>
            <p className="text-gray-600 text-sm text-center mb-4">
              Consulta los postulantes con vacantes disponibles.
            </p>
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
              className="w-full z-10"
              classNamePrefix="select"
            />
          </div>

          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <span className="text-indigo-600 text-2xl mb-4">🎯</span>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              Reporte por Semestre y Vacantes
            </h3>
            <p className="text-gray-600 text-sm text-center mb-4">
              Consulta los postulantes con vacantes disponibles.
            </p>
            <Select
              options={semestres.map((semestre) => ({
                value: semestre.id_semestre,
                label: semestre.nombre,
              }))}
              onChange={(option) =>
                handlePreviewPostulantesCarreras(option?.label || "")
              }
              isClearable
              placeholder="Seleccione un semestre..."
              className="w-full z-10"
              classNamePrefix="select"
            />
          </div>
        </div>

        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-xl shadow-xl p-6">
            <h3 className="text-2xl font-semibold text-gray-700 mb-4 text-center">
              Vista Previa del Reporte
            </h3>
            <div className="w-full h-[600px] rounded-lg overflow-hidden">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
