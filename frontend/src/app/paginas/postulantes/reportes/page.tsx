"use client";
import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import ContainerSelect from "@/src/app/components/postulantes/ContainerSelect";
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
    handlePreviewPostulantesCargosLaborales,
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
          <ContainerSelect
            title="Reporte por Semestre"
            description="Consulta los postulantes según el semestre seleccionado."
            icon="📊"
          >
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
          </ContainerSelect>

          <ContainerSelect
            title="Datos Postulantes"
            description="Visualiza la información general de los postulantes."
            icon="📑"
          >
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
          </ContainerSelect>
          <ContainerSelect
            title="Reporte por Carreras"
            description="Consulta los postulantes agrupados por carreras."
            icon="📊"
          >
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
          </ContainerSelect>

          <ContainerSelect
            title="Reporte por Cargos Laborales"
            description="Consulta los postulantes agrupados por cargos laborales."
            icon="🧥"
          >
            <Select
              options={semestres.map((semestre) => ({
                value: semestre.id_semestre,
                label: semestre.nombre,
              }))}
              onChange={(option) =>
                handlePreviewPostulantesCargosLaborales(option?.label || "")
              }
              isClearable
              placeholder="Seleccione un semestre..."
              className="w-full z-10"
              classNamePrefix="select"
            />
          </ContainerSelect>
          <ContainerSelect
            title="Reporte por Semestre y Vacantes"
            description="Consulta los postulantes con vacantes disponibles."
            icon="🎯"
            className="bg-blue-200 rounded-xl p-4 shadow-lg flex flex-col items-center border-2 border-blue-500 "
          >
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
              className="w-full z-10 "
              classNamePrefix="select"
            />
          </ContainerSelect>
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
