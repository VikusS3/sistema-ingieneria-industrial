/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { BackToDashboardReportes } from "@/src/app/components/backButtons/BackToDashboardReporte";
import useReporteEgresados from "@/src/app/hooks/Egresados/useReporteEgresados";
import { useProgramas } from "@/src/app/hooks/Programas/useProgramas";
import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";
import { Download, Eye } from "lucide-react";
import { useEffect, useState } from "react";
import Select from "react-select";

type SelectOption = {
  value: string;
  label: string;
};

export default function DownloadButton() {
  const {
    pdfUrl,
    PdfViewerComponent,
    setPdfUrl,
    handlePreviewEgresadosPorProgramaSemestre,
    handleDownloadEgresadosPorProgramaSemestre,
  } = useReporteEgresados();
  const { programas } = useProgramas();
  const { semestres } = useSemestre();

  const [selectPrograma, setSelectPrograma] = useState<SelectOption | null>(
    null
  );
  const [selectSemestre, setSelectSemestre] = useState<string | null>(null);

  useEffect(() => {
    setPdfUrl(null);
  }, [selectPrograma, selectSemestre, setPdfUrl]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8 text-black">
      <div className="max-w-6xl mx-auto p-8 bg-white rounded-2xl shadow-2xl space-y-8">
        {/* Botón de regreso al dashboard */}
        <BackToDashboardReportes />

        {/* Título principal */}
        <h2 className="text-3xl font-extrabold text-gray-800 text-center">
          Reporte de Egresados
        </h2>

        {/* Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          <div className="w-full max-w-lg p-6 border border-gray-200 rounded-2xl shadow-xl bg-gradient-to-br from-white to-gray-50">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
              Filtrar por Programa y Semestre
            </h3>
            <Select
              id="semestre"
              name="semestre"
              placeholder="Seleccione un semestre"
              value={semestres.find(
                (option) => option.id_semestre === Number(selectSemestre)
              )}
              onChange={(selected) => {
                const newValue = selected?.nombre.replace(/-/g, "");
                setSelectSemestre(newValue || null);
              }}
              options={semestres}
              getOptionLabel={(option) => option.nombre}
              getOptionValue={(option) => option?.nombre || ""}
              isClearable
            />
          </div>

          <div className="w-full max-w-lg p-6 border border-gray-200 rounded-2xl shadow-xl bg-gradient-to-br from-white to-gray-50">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
              Filtrar por Programa
            </h3>
            <Select
              value={selectPrograma}
              options={programas.map((programa) => ({
                value: programa.codigo,
                label: programa.nombre,
              }))}
              isClearable
              placeholder="Seleccione un programa..."
              className="w-full z-10"
              classNamePrefix="select"
              onChange={(v: any) => setSelectPrograma(v)}
            />
          </div>
        </div>

        {/* Botones */}
        <section className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <button
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white text-lg font-medium rounded-full shadow hover:bg-blue-700 transition"
            onClick={() => {
              handlePreviewEgresadosPorProgramaSemestre(
                selectPrograma?.value || "",
                selectSemestre || ""
              );
            }}
            disabled={!selectPrograma || !selectSemestre}
          >
            <Eye className="w-5 h-5" />
            Ver Alumnos Egresados
          </button>
          <button
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white text-lg font-medium rounded-full shadow hover:bg-green-700 transition"
            onClick={() => {
              handleDownloadEgresadosPorProgramaSemestre(
                selectPrograma?.value || "",
                selectSemestre || ""
              );
            }}
            disabled={!selectPrograma || !selectSemestre}
          >
            <Download className="w-5 h-5" />
            Descargar Reporte
          </button>
        </section>

        {/* Vista previa PDF */}
        {pdfUrl && (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 mt-8">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">
              Vista Previa del Reporte
            </h3>
            <div className="h-[750px] rounded-lg overflow-hidden border border-gray-300">
              <PdfViewerComponent pdfUrl={pdfUrl} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
