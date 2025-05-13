"use client";

import { BentoBox } from "@/src/app/components/ui/BentoBox";
import { LayoutGrid, RadarIcon, PieChart, BarChart2 } from "lucide-react";
import { DocentePorGradoChart } from "./DocentePorGradoChart";
import CargaHorarioDocenteChart from "../horario/CargaHorarioDocenteChart";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { DocentePorContratoChart } from "./DocentePorContratoChart";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas de Docentes
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>

        <BackButton title="Volver a Docentes" href="/paginas/docentes" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Docente Por Grado" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <RadarIcon className="w-4 h-4 text-yellow-500" />
            <span className="text-sm text-gray-600">
              Distribucion de docentes por grado
            </span>
          </div>
          <DocentePorGradoChart />
        </BentoBox>

        <BentoBox title="Docente Por Contrato" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-gray-600">
              Distribucion de docentes por contrato
            </span>
          </div>
          <DocentePorContratoChart />
        </BentoBox>
      </div>
      <div className="max-w-7xl mx-auto mt-6">
        <BentoBox title="Carga Horaria" className="h-[400px] ">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-indigo-500" />
            <span className="text-sm text-gray-600">
              Top 5 docentes con mayor carga horaria
            </span>
          </div>
          <CargaHorarioDocenteChart />
        </BentoBox>
      </div>
    </div>
  );
}
