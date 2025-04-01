"use client";

import { BentoBox } from "@/src/app/components/ui/BentoBox";
import { LayoutGrid, AreaChart, PieChart } from "lucide-react";
import SilabusSemestreChart from "./SilabusSemestreChart";
import { BackButton } from "@/src/app/components/Buttons/BackButton";
import SilabusProgramaChart from "./SilabusProgramaChart";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas de Silabus
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>

        <BackButton title="Volver a Silabus" href="/paginas/silabus" />
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <BentoBox title="Silabus Por Semestre" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <AreaChart className="w-4 h-4 text-cyan-500" />
            <span className="text-sm text-gray-600">
              Cantidad de silabus por semestre
            </span>
          </div>
          <SilabusSemestreChart />
        </BentoBox>
        <BentoBox title="Silabus Por Programa" className="h-[300px] ">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="w-4 h-4 text-cyan-500" />
            <span className="text-sm text-gray-600">
              Cantidad de silabus por programa
            </span>
          </div>
          <SilabusProgramaChart />
        </BentoBox>
      </div>
    </div>
  );
}
