"use client";

import { BackButton } from "@/src/app/components/Buttons/BackButton";
import { BentoBox } from "@/src/app/components/ui/BentoBox";
import { LayoutGrid, BarChart3, PieChart, BarChart2 } from "lucide-react";
import GradoSustentacionesChart from "./GradoSustentacionesChart";
import SustentacionesAnioChart from "./SustentacionesAnioChart";
import SustentacionesParticipacionesChart from "./SustentacionesParticipacionesChart";
import { MencionSustentacionesChart } from "./MencionSustentacionesChar";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas de Sustentaciones
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>

        <BackButton
          title="Volver a Sustentaciones"
          href="/paginas/sustentaciones"
        />
      </header>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <BentoBox
            title="Sustentacion por Grado Finalizadas"
            className="h-[300px] "
          >
            <div className="flex items-center gap-2 mb-2">
              <PieChart className="w-4 h-4 text-pink-500" />
              <span className="text-sm text-gray-600">Demografia</span>
            </div>
            <GradoSustentacionesChart />
          </BentoBox>
          <BentoBox
            title="Sustentacione por Año Finalizadas"
            className="h-[300px] "
          >
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600">Tendencia Año</span>
            </div>
            <SustentacionesAnioChart />
          </BentoBox>

          <BentoBox
            title="Sustentaciones por Mención Finalizadas"
            className="h-[300px] "
          >
            <div className="flex items-center gap-2 mb-2">
              <PieChart className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-gray-600">Menciones</span>
            </div>
            <MencionSustentacionesChart />
          </BentoBox>
        </div>

        <div className="mb-6 w-full mx-auto mt-6">
          <BentoBox title="Participacion Docente" className="h-[500px] ">
            <div className="flex items-center gap-2 mb-2">
              <BarChart2 className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-gray-600">
                Por Maestría y Ciclo
              </span>
            </div>
            <SustentacionesParticipacionesChart />
          </BentoBox>
        </div>
      </div>
    </div>
  );
}
