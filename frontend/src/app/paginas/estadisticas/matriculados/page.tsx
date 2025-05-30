"use client";

import { LayoutGrid } from "lucide-react";
import { BackButton } from "@/src/app/components/Buttons/BackButton";

import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";
import Select from "react-select";
import { useState } from "react";
import GraficosGeneralesMatriculados from "@/src/app/components/matriculados/GraficosGeneralesMatriculados";
import GraficosSemestreMatriculados from "./semestre/GraficoSemestreMatriculados";

export default function Page() {
  const [semestre, setSemestre] = useState<string | null>(null);
  const { semestres } = useSemestre(); //recodar cambiar a false para ver si funciona
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado */}
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center w-full bg-white p-6 rounded-xl shadow-md">
          <div className="flex items-center gap-4">
            <LayoutGrid className="w-10 h-10 text-indigo-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Dashboard de Estadísticas de Matriculados
              </h1>
              <p className="text-gray-600 mt-1">
                Tus métricas y estadísticas más importantes en un solo lugar
              </p>
            </div>
          </div>
          <BackButton
            title="Volver a Matriculados"
            href="/paginas/matriculados"
          />
        </header>

        {/* Tarjeta de Filtro */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Filtrar por Semestre
          </h2>
          <Select
            options={semestres.map((semestre) => ({
              value: semestre.nombre.replace("-", ""),
              label: semestre.nombre,
            }))}
            onChange={(selectedOption) =>
              setSemestre(selectedOption?.value as string | null)
            }
            placeholder="Seleccione un semestre"
            isClearable
            className="w-full sm:w-96"
            value={semestre ? { value: semestre, label: semestre } : undefined}
          />
        </div>

        {/* Gráficos */}
        <div className="mt-8">
          {semestre ? (
            <>
              <p className="text-gray-700 text-lg font-medium mb-4">
                Mostrando datos para el semestre:
                <span className="text-indigo-600 font-semibold">
                  {" "}
                  {semestre}
                </span>
              </p>
              <GraficosSemestreMatriculados codSemestre={semestre} />
            </>
          ) : (
            <GraficosGeneralesMatriculados />
          )}
        </div>
      </div>
    </div>
  );
}
