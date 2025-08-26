"use client";

import { BentoBox } from "@/src/app/components/ui/BentoBox";
import { LayoutGrid, BarChart2Icon, LineChart } from "lucide-react";

import { BackButton } from "@/src/app/components/Buttons/BackButton";
import EgresadosSemestreChart from "./EgresadosSemestreChart";
import EgresadosMaestriaChart from "./EgresadosMaestriaChart";
import EgresadosAnioChart from "./EgresadosAnioChart";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="mb-8 flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              Dashboard de Estadísticas de Egresados
            </h1>
          </div>
          <p className="text-gray-600 mt-2">
            Tus métricas y estadísticas más importantes en un solo lugar
          </p>
        </div>

        <BackButton title="Volver a Egresados" href="/paginas/egresados" />
      </header>
      <div className="max-w-7xl mx-auto ">
        <div>
          <BentoBox title="Egresados Por Semestre" className="h-[300px] ">
            <div className="flex items-center gap-2 mb-2">
              <BarChart2Icon className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-600">
                Distribucion de egresados por semestre
              </span>
            </div>
            <EgresadosSemestreChart />
          </BentoBox>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-6">
          <BentoBox title="Egresados Por Maestria" className="h-[300px] ">
            <div className="flex items-center gap-2 mb-2">
              <BarChart2Icon className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-600">
                Distribucion de egresados por maestria
              </span>
            </div>
            <EgresadosMaestriaChart />
          </BentoBox>

          <BentoBox title="Egresados Por Año de Ingreso" className="h-[300px] ">
            <div className="flex items-center gap-2 mb-2">
              <LineChart className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-600">
                Distribucion de egresados por año de ingreso
              </span>
            </div>
            <EgresadosAnioChart />
          </BentoBox>
        </div>
      </div>
    </div>
  );
}
