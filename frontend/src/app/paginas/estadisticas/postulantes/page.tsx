"use client";

import { LayoutGrid } from "lucide-react";
import { BackButton } from "@/src/app/components/BackButton";

import { useSemestre } from "@/src/app/hooks/Semestre/useSemestre";
import Select from "react-select";
import GraficosGenerales from "@/src/app/components/alumnosInscritos/GraficosGenerales";
import { useState } from "react";
import GraficosSemestre from "./semestre/GraficosSemestre";

export default function Page() {
  const [semestre, setSemestre] = useState<string | null>(null);
  const { semestres } = useSemestre(false);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas de Postulantes
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>

        <BackButton title="Volver a Postulantes" href="/paginas/postulantes" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">
            Filtrar por Semestre
          </h2>
          <Select
            options={semestres.map((semestre) => ({
              value: semestre.nombre,
              label: semestre.nombre,
            }))}
            onChange={(selectedOption) =>
              setSemestre(selectedOption?.value as string)
            }
            placeholder="Seleccione un semestre"
            isClearable
          />
        </div>
      </div>
      {semestre ? (
        <div>
          <p className="text-gray-800 mt-6">
            Mostrando datos para el semestre: {semestre}
          </p>
          <GraficosSemestre semestre={semestre} />
        </div>
      ) : (
        <GraficosGenerales />
      )}
    </div>
  );
}
